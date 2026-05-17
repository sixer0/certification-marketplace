const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const userRepository = require('../repositories/user.repository');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key';
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || 'super-refresh-secret-key';

class AuthService {
  async hashPassword(password) {
    return await bcrypt.hash(password, 10);
  }

  async comparePassword(password, hash) {
    return await bcrypt.compare(password, hash);
  }

  async generateTokens(user) {
    const payload = { id: user.id, email: user.email, role: user.role_name };

    const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign(payload, REFRESH_TOKEN_SECRET, { expiresIn: '7d' });

    return { accessToken, refreshToken };
  }

  async login(email, password) {
    const user = await userRepository.findByEmail(email);
    if (!user) throw new Error('User not found');

    const isPasswordValid = await this.comparePassword(password, user.password);
    if (!isPasswordValid) throw new Error('Invalid credentials');

    const userWithRole = await userRepository.findById(user.id);
    return this.generateTokens(userWithRole);
  }

  async validateToken(token) {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }

  async refreshAccessToken(refreshToken) {
    try {
      const payload = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET);
      const user = await userRepository.findById(payload.id);
      if (!user) throw new Error('User no longer exists');

      return this.generateTokens(user);
    } catch (error) {
      throw new Error('Invalid refresh token');
    }
  }
}

module.exports = new AuthService();
