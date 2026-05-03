const {User} = require('../models');
const bcrypt = require('bcrypt');

const authController = {};

// 차후 로그아웃 기능 추가 예정
// jwt 토큰 만료식으로 진행하고자함

// 회원가입
authController.register = async (req , res) => {
    try{
        const {loginId, password, nickname } = req.body;

        // 1. 중복 체크
            const existingUser = await User.findOne({where : { userId : loginId}});
            if(existingUser){
                return res.status(400).json({success : false, message : '이미 존재하는 ID'});
            }
            // 2. 비밀번호 암호화
            const hashedPassword = await bcrypt.hash(password, 10);

            // 3. DB 저장
            const newUser = await User.create({
                userId : loginId,
                password : hashedPassword,
                nickname : nickname,
                provider : 'LOCAL'
            });
            res.status(200).json({success : true, message : '회원가입 완료!'});
    }catch(error){
        console.error(error);
        res.status(500).json({success : false, message : '서버 오류'});
    }
};

authController.login = async (req, res) => {
    try {
            const { loginId, password} = req.body;

            // 1. DB에서 해당 ID 유저 찾기
            const user = await User.findOne({where : {userId : loginId}});
            
            if(!user){
                return res.status(401).json({success : false, message : '아이디 또는 비밀번호를 확인해주세요.'});
            }   
        
            // 2. 비밀번호 확인
            const isMatch = await bcrypt.compare(password, user.password);

            if (!isMatch){
                return res.status(401).json({success : false, message : '아이디 또는 비밀번호를 확인해주세요.'});
            }
            res.status(200).json({
                success : true,
                message : '로그인 성공',
                nickname : user.nickname,
                userId : user.id
            });
        

    } catch(error) {
        res.status(500).json({success : false, message : '서버 오류'});
    }
};

authController.checkNickname = async (req, res) => {
    try {
        const {nickname} = req.query; // GET 요청이라 query에서 가져옴
        
        const existingNickname = await User.findOne({where : {nickname : nickname}});

        if(existingNickname){
            return res.status(409).json({success : false, message : '이미 사용중인 닉네임입니다.'});
        }
        res.status(200).json({success : true, message : '사용 가능한 닉네임 입니다.'});

    }catch(error){
        console.error(error);
        res.status(500).json({success : false, message : '서버 오류'});
    }
};

authController.update = async(req, res) => {
    try{
        const {loginId, nickname, currentPassword, newPassword} = req.body;

        // 유저 찾기
        const user = await User.findOne({where : {userId : loginId}});

        if (!user){
            return res.status(404).json({success : false, message : '유저를 찾을 수 없습니다.'});
        }

        // 현재 비밀번호 확인
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if(!isMatch){
            return res.status(401).json({success : false, message : '현재 비밀번호가 일치하지 않습니다.'});

        }
        // 변경할 데이터 준비
        const updateData = {nickname : nickname};

        // 새 비밀번호가 입력되었다면 암호화해서 추가
        if (newPassword && newPassword.trim() !== ''){
            const hashedPassword = await bcrypt.hash(newPassword, 10);
            updateData.password = hashedPassword;
        }
        // DB 업데이트
        await user.update(updateData);
        
        // 업데이트된 유저 정보 반환
        res.status(200).json({
            success : true,
            message : '정보가 성공적으로 변경되었습니다.',
            nickname : user.nickname,
            loginId : user.userId
            
        });


    }catch(error){
        console.error(error);
        res.status(500).json({success : false, message : '서버 오류'});
    }
};

module.exports = authController;