import React, { useState} from 'react';
import { checkNickname , updateUserInfo} from '../../service/authService';

function MyPage ({user, setView, setUser}){
    
    // 입력 폼 데이터 관리
    const [formData, setFormData] = useState({
        nickname : user.nickname,
        currentPassword : '',
        newPassword : '',
        confirmPassword : ''
    });

    // 닉네임 중복 체크 상태 
    const [isNicknameChecked, setIsNicknameChecked] = useState(false);
    const [checkedNickname, setCheckedNickname] = useState('');

    // 입력값 변경 핸들러
    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prev => ({...prev, [name]: value }));

        // 닉네임을 다시 칠때 중복체크 상태 초기화  
          if(name === 'nickname'){
            setIsNicknameChecked(false);
        }
    };

    // 닉네임 중복 확인 (차후 api 연결)
    const handleCheckDuplicate = async () =>{
       try{
        const response = await checkNickname(formData.nickname);
        if(response.ok){
          alert('사용 가능한 닉네임 입니다.');
          setIsNicknameChecked(true);
          setCheckedNickname(formData.nickname);

        }else{
          alert('이미 사용중인 닉네임입니다.');
        }
       }catch(error){
        alert('서버통신 오류');
       }
     };
     
     // 최종 변경 저장
     const handleSubmit = async () => {
        if(formData.nickname !== user.nickname){
            if(!isNicknameChecked || formData.nickname !== checkedNickname){
                alert('닉네임 중복확인이 필요합니다.');
                return;
            }
        }

        if(formData.newPassword !== formData.confirmPassword){
          alert('새 비밀번호가 일치하지 않습니다.');
          return;
        }

        try{
          const response = await updateUserInfo({
            loginId : user.loginId,
            nickname : formData.nickname,
            currentPassword : formData.currentPassword,
            newPassword : formData.newPassword
          });
          if(response.ok){
            const result = await response.json(); // 수정된 유저 정보
            setUser(result);
            localStorage.setItem('user', JSON.stringify(result));
            alert('정보가 성공적으로 변경되었습니다.');
            setView('LOBBY');
          }else{
            const errorData = await response.json();
            alert(errorData.message || '수정에 실패했습니다. 입력 정보를 다시 확인해주세요.');

          }

        }catch(error){
            alert('서버통신 오류');
        }
     };
    

return(
    <div className="max-w-md mx-auto bg-zinc-900 p-6 rounded-lg shadow-xl text-white animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 text-center">마이페이지</h2>

      {/* 아이디 영역 (Read Only) */}
      <div className="mb-4">
        <label className="text-sm text-zinc-400">아이디</label>
        <input 
          type="text" 
          value={user.loginId} 
          readOnly 
          className="w-full bg-zinc-800 border border-zinc-700 p-2 rounded mt-1 opacity-60 cursor-not-allowed"
        />
      </div>

      {/* 닉네임 영역 */}
      <div className="mb-6">
        <label className="text-sm text-zinc-400">닉네임 변경</label>
        <div className="flex gap-2 mt-1">
          <input 
            name="nickname"
            value={formData.nickname}
            onChange={handleChange}
            className="flex-1 bg-zinc-800 border border-zinc-700 p-2 rounded focus:outline-none focus:border-red-800"
          />
          <button 
            onClick={handleCheckDuplicate}
            className={`px-3 py-1 rounded text-sm transition ${isNicknameChecked ? 'bg-green-700' : 'bg-zinc-700 hover:bg-zinc-600'}`}
          >
            {isNicknameChecked ? '체크됨' : '중복확인'}
          </button>
        </div>
      </div>

      <hr className="border-zinc-800 mb-6" />

      {/* 비밀번호 변경 영역 */}
      <div className="space-y-4">
        <div>
          <label className="text-sm text-zinc-400">현재 비밀번호</label>
          <input 
            type="password"
            name="currentPassword"
            value={formData.currentPassword}
            onChange={handleChange}
            placeholder="변경 시 필수 입력"
            className="w-full bg-zinc-800 border border-zinc-700 p-2 rounded mt-1"
          />
        </div>
        <div>
          <label className="text-sm text-zinc-400">새 비밀번호</label>
          <input 
            type="password"
            name="newPassword"
            value={formData.newPassword}
            onChange={handleChange}
            className="w-full bg-zinc-800 border border-zinc-700 p-2 rounded mt-1"
          />
        </div>
        <div>
          <label className="text-sm text-zinc-400">새 비밀번호 확인</label>
          <input 
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full bg-zinc-800 border border-zinc-700 p-2 rounded mt-1"
          />
        </div>
      </div>

      {/* 버튼 영역 */}
      <div className="flex flex-col gap-3 mt-10">
        <button 
          onClick={handleSubmit}
          className="w-full bg-red-800 hover:bg-red-700 py-3 rounded font-bold transition"
        >  
          정보 수정 완료
        </button>
        <button 
          onClick={() => setView('LOBBY')}
          className="text-zinc-500 underline text-sm hover:text-zinc-300 transition"
        >
          로비로 돌아가기
        </button>
      </div>
    </div>
  );

}
export default MyPage;