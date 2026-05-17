const assessmentRepository = require('../repositories/assessment.repository');
const axios = require('axios');

class AssessmentService {
  async scheduleAssessment(data) {
    return await assessmentRepository.createAssessment(data);
  }

  async setStatus(id, status) {
    return await assessmentRepository.updateAssessmentStatus(id, status);
  }

  async recordScore(data) {
    return await assessmentRepository.saveScore(data);
  }

  async submitDecision(data) {
    const decisionId = await assessmentRepository.saveDecision(data);
    
    if (data.final_decision === 'competent') {
      try {
        const assessment = await assessmentRepository.getAssessmentById(data.assessment_id);
        
        // Fetch user info from User Service
        const userResponse = await axios.get(`http://user-service:3002/users/profile/${assessment.user_id}`);
        const user = userResponse.data;

        // Fetch program info from Program Service
        const programResponse = await axios.get(`http://program-service:3003/programs/${assessment.program_id}`);
        const program = programResponse.data;

        // Trigger Certificate Generation
        await axios.post('http://certificate-service:3007/certificates/generate', {
          userId: assessment.user_id,
          programId: assessment.program_id,
          name: user.name,
          programName: program.title
        });
      } catch (error) {
        console.error('Certificate generation failed:', error.message);
        // We don't fail the decision just because the certificate failed, 
        // but in a real system we'd use a message queue for reliability.
      }
    }
    
    return decisionId;
  }

  async getAssessmentsByUser(userId) {
    return await assessmentRepository.findByUserId(userId);
  }
}

module.exports = new AssessmentService();
