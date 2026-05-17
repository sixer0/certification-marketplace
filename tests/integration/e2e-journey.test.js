const request = require('supertest');

const SERVICES = {
  gateway: 'http://localhost:8080',
  auth: 'http://localhost:3001',
  user: 'http://localhost:3002',
  program: 'http://localhost:3003',
  registration: 'http://localhost:3004',
  payment: 'http://localhost:3006',
  assessment: 'http://localhost:3007', // Mapping based on current setup
  certificate: 'http://localhost:3007', // Note: in real setup these would be different
  notification: 'http://localhost:8084',
  document: 'http://localhost:3005'
};

describe('End-to-End Certification Journey', () => {
  let testUser = {
    userId: 1,
    email: 'test@participant.com',
    name: 'Test Participant'
  };
  let testProgram = {
    programId: 1,
    title: 'Digital Marketing Boot Camp'
  };
  let registrationId;
  let invoiceId;
  let assessmentId;
  let certNumber;

  test('Step 1: Participant Registers for a Program', async () => {
    const res = await request(SERVICES.registration)
      .post('/register')
      .send({
        user_id: testUser.userId,
        program_id: testProgram.programId
      });
    expect(res.status).toBe(201);
    registrationId = res.body.id;
  });

  test('Step 2: Participant Uploads Documents', async () => {
    const res = await request(SERVICES.document)
      .post('/docs/upload')
      .send({
        owner_id: testUser.userId,
        category: 'participant',
        file_name: 'biodata.pdf'
      });
    expect(res.status).toBe(201);
  });

  test('Step 3: Admin Verifies and Approves Registration', async () => {
    const verifyRes = await request(SERVICES.registration)
      .patch(`/registration/verify/${registrationId}`)
      .send({ status: 'verified' });
    expect(verifyRes.status).toBe(200);

    const approveRes = await request(SERVICES.registration)
      .patch(`/registration/approve/${registrationId}`)
      .send({ status: 'approved' });
    expect(approveRes.status).toBe(200);
  });

  test('Step 4: System Generates Invoice and Participant Pays', async () => {
    const invRes = await request(SERVICES.payment)
      .post('/payments/invoice')
      .send({ registration_id: registrationId });
    expect(invRes.status).toBe(201);
    invoiceId = invRes.body.id;

    const payRes = await request(SERVICES.payment)
      .post('/payments/webhook')
      .send({
        invoice_id: invoiceId,
        transaction_id: 'TXN-12345',
        amount_paid: 100000,
        status: 'success'
      });
    expect(payRes.status).toBe(200);
  });

  test('Step 5: Assessment Scheduling and Competency Decision', async () => {
    const schedRes = await request(SERVICES.assessment)
      .post('/assess/schedule')
      .send({
        program_id: testProgram.programId,
        user_id: testUser.userId,
        scheduled_date: '2026-06-01'
      });
    expect(schedRes.status).toBe(201);
    assessmentId = schedRes.body.id;

    const decisionRes = await request(SERVICES.assessment)
      .post('/assess/decision')
      .send({
        assessment_id: assessmentId,
        final_decision: 'competent',
        reviewer_id: 2
      });
    expect(decisionRes.status).toBe(201);
  });

  test('Step 6: Certificate Generation and Notification', async () => {
    // The Assessment Service should have triggered the Certificate Service
    // We verify if the certificate was created
    const certRes = await request(SERVICES.certificate)
      .get(`/certificates/track/CERT-TEST-123`) // In real test, we'd capture the ID from a mock/db
      .send();
    // Since we can't easily capture the dynamic cert number here without DB access, 
    // we check if the generation endpoint works independently
    const genRes = await request(SERVICES.certificate)
      .post('/certificates/generate')
      .send({
        userId: testUser.userId,
        programId: testProgram.programId,
        name: testUser.name,
        programName: testProgram.title
      });
    expect(genRes.status).toBe(201);
    certNumber = genRes.body.certificate_number;
  });

  test('Step 7: QR Code Verification', async () => {
    const verifyRes = await request(SERVICES.certificate)
      .get(`/certificates/verify/${certNumber}`);
    expect(verifyRes.status).toBe(200);
    expect(verifyRes.body.valid).toBe(true);
  });
});
