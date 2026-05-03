require('dotenv').config();
const express = require('express');
const http = require('http');
const {Server} = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

const authRouter = require('./routes/authRouter');

const io = new Server(server,
    {
        cors: {
            origin : "http://localhost:3005", 
            methods : ["GET", "POST"]
        }
    }
);

app.use(cors());
app.use(express.json());

// 라우터
app.use('/auth', authRouter);



// DB연결 (Sequelize)
const db = require('./models');
db.sequelize.sync({ force : false }).then(()=>{
    console.log("MySQL 연결 성공");
});

// 소켓 로직 연결(파일 분리)
require('./sockets')(io);


const PORT = process.env.PORT || 3000;
server.listen(PORT, ()=>{
    console.log(`${PORT}번 포트에서 서버 가동`);
});