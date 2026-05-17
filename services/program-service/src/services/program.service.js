const programRepository = require('../repositories/program.repository');

class ProgramService {
  async getAllPrograms() {
    return await programRepository.findAllPrograms();
  }

  async getProgramById(id) {
    return await programRepository.findProgramById(id);
  }

  async createProgram(data) {
    return await programRepository.createProgram(data);
  }

  async scheduleProgram(data) {
    return await programRepository.createSchedule(data);
  }

  async getSchemes() {
    return await programRepository.findSchemes();
  }
}

module.exports = new ProgramService();
