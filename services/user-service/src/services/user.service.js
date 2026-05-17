const userRepository = require('../repositories/user.repository');

class UserService {
  async getParticipantProfile(userId) {
    return await userRepository.getProfile(userId);
  }

  async updateParticipantProfile(userId, data) {
    return await userRepository.updateProfile(userId, data);
  }

  async getUserMemberships(userId) {
    return await userRepository.getMemberships(userId);
  }

  async assignToOrganization(userId, orgId, role) {
    return await userRepository.addMembership(userId, orgId, role);
  }
}

module.exports = new UserService();
