const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  password: {
    type: DataTypes.STRING,
    allowNull: true 
  },
  // [수정 포인트] email 대신 userId로 변경하고 이메일 검사 삭제
  userId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
    // validate: { isEmail: true } <- 이건 이메일 형식이 아니면 에러내니까 삭제!
  },
  nickname: {
    type: DataTypes.STRING(30),
    allowNull: false,
    unique: true
  },
  provider: {
    type: DataTypes.ENUM('KAKAO', 'GOOGLE', 'LOCAL'),
    defaultValue: 'LOCAL'
  },
  profileImg: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('ACTIVE', 'BANNED', 'PENDING'),
    defaultValue: 'ACTIVE'
  },
  bio: {
    type: DataTypes.STRING(100),
    allowNull: true
  }
}, {
  timestamps: true,
  paranoid: true
});

module.exports = User;