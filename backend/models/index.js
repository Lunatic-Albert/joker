const sequelize = require('../config/database'); // DB 연결 설정 불러오기
const Sequelize = require('sequelize');

const User = require('./User');
const Friendship = require('./Friendship');
// 나중에 만든 모델들도 여기에 추가
// const GameSession = require('./GameSession');
// const Participant = require('./Participant');

const db = {};

db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.User = User;
db.Friendship = Friendship;
// db.GameSession = GameSession;
// db.Participant = Participant;

// --- 관계 설정 (Association) ---

// 친구 관계 (N:M)
User.belongsToMany(User, {
  as: 'Friends',
  through: Friendship,
  foreignKey: 'userId',
  otherKey: 'friendId'
});

User.belongsToMany(User, {
  as: 'Followers',
  through: Friendship,
  foreignKey: 'friendId',
  otherKey: 'userId'
});

// 여기에 추가적인 관계 설정 (예: User와 GameSession 등)을 작성

module.exports = db; // 이제 index.js에서 db.sequelize.sync()가 가능해짐!