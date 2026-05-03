const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Friendship = sequelize.define('Friendship', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  // 요청 상태 관리
  status: {
    type: DataTypes.ENUM('PENDING', 'ACCEPTED', 'BLOCKED'),
    defaultValue: 'PENDING'
  }
});

module.exports = Friendship;