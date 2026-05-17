const registrationRepository = require('../repositories/registration.repository');

class RegistrationService {
  async register(data) {
    const existing = await registrationRepository.findByUserIdAndProgram(data.user_id, data.program_id);
    if (existing) throw new Error('User already registered for this program');

    return await registrationRepository.createRegistration(data);
  }

  async updateRegistrationStatus(registrationId, status) {
    return await registrationRepository.updateStatus(registrationId, status);
  }

  async getPendingVerifications() {
    return await registrationRepository.findPendingVerifications();
  }
}

module.exports = new RegistrationService();
