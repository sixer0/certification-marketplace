const axios = require('axios');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:8080';
const LOG_FILE = path.join(__dirname, 'e2e_simulation_results.txt');
const SIMULATION_TIMEOUT = 30000; // 30 seconds timeout

async function log(message) {
  const entry = `[${new Date().toISOString()}] ${message}\n`;
  console.log(message);
  fs.appendFileSync(LOG_FILE, entry);
}

async function runStep(name, fn) {
  await log(`Executing Step: ${name}...`);
  try {
    // Wrap each step in a timeout
    const result = await Promise.race([
      fn(),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error(`Step Timeout: ${name} exceeded ${SIMULATION_TIMEOUT/1000}s`)), SIMULATION_TIMEOUT)
      )
    ]);
    await log(`✅ ${name} completed successfully.`);
    return result;
  } catch (error) {
    await log(`❌ ${name} FAILED: ${error.message}`);
    throw error;
  }
}

async function runSimulation() {
  try {
    await fs.promises.writeFile(LOG_FILE, '--- E2E SIMULATION START ---\\n');

    // 1. Participant Journey
    const participantToken = await runStep('Participant Login', async () => {
      const res = await axios.post(`${BASE_URL}/auth/login`, { 
        email: 'participant@test.com', 
        password: 'password' 
      });
      return res.data.token;
    });

    const regId = await runStep('Participant Registration', async () => {
      const res = await axios.post(`${BASE_URL}/register`, { 
        user_id: 1, 
        program_id: 2 
      });
      return res.data.id;
    });

    await runStep('Payment Invoice Generation', async () => {
      const res = await axios.post(`${BASE_URL}/payments/invoice`, { registration_id: regId });
      return res.data.id;
    });

    await runStep('Payment Webhook Success', async () => {
      await axios.post(`${BASE_URL}/payments/webhook`, { 
        invoice_id: 1, // Using known mock ID for simplicity
        transaction_id: 'TXN-SIM-123', 
        status: 'success' 
      });
    });

    // 2. Admin Journey
    await runStep('Admin Login', async () => {
      await axios.post(`${BASE_URL}/auth/login`, { 
        email: 'admin@test.com', 
        password: 'password' 
      });
    });

    await runStep('Admin Verification', async () => {
      await axios.patch(`${BASE_URL}/registration/verify/${regId}`, { status: 'verified' });
    });

    // 3. Assessor Journey
    await runStep('Assessor Decision', async () => {
      await axios.post(`${BASE_URL}/assess/decision`, { 
        assessment_id: 201, 
        final_decision: 'competent', 
        reviewer_id: 4 
      });
    });

    // 4. Certification & Notification
    const certNumber = await runStep('Certificate Generation', async () => {
      const res = await axios.post(`${BASE_URL}/certificates/generate`, {
        userId: 1,
        programId: 1,
        name: 'John Participant',
        programName: 'Digital Marketing Professional'
      });
      return res.data.certificate_number;
    });

    await runStep('Public Verification', async () => {
      const res = await axios.get(`${BASE_URL}/certificates/verify/${certNumber}`);
      if (!res.data.valid) throw new Error('Certificate marked as invalid');
    });

    // 5. Reporting
    await runStep('Reporting Dashboard Check', async () => {
      const res = await axios.get(`${BASE_URL}/reports/dashboard`);
      if (!res.data.summary) throw new Error('Reporting summary missing');
    });

    await log('--- E2E SIMULATION COMPLETE - ALL STEPS PASSED ---');
  } catch (error) {
    await log(`!!! SIMULATION ABORTED !!!\nReason: ${error.message}`);
    process.exit(1);
  }
}

runSimulation();
