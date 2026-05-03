module.exports = (io) =>{
    io.on("connection", (socket)=>{
        console.log('유저 접속', socket.id);

        // 방 입장 예시
        socket.on("joinRoom", (roomCode) => {
            socket.join(roomCode);
            console.log(`${socket.id}가 ${roomCode}방에 입장함`);
        });

        socket.on("disconnect" , () =>{
            console.log("유저 접속 해제 : ", socket.id);
        });


    });
};
