import React, {useState} from 'react';
import {loginUser} from '../../service/authService';


function Login({setView, onLoginSuccess}){
    const [loginData, setLoginData] = useState({
        loginId :'',
        password : ''
    });


  const handleChange = (e) => {
    const {name, value} = e.target;
    setLoginData( prev => ({
      ...prev, [name] : value }  ));
  };

  const handleLogin = async () => {
   try{
    const response = await loginUser(loginData);
    const result = await response.json(); // 서버가 보내준 결과

    if(response.ok){
        alert (`${result.nickname}님 환영합니다.`);
        onLoginSuccess(result);
        console.log('로그인 성공 데이터 : ', result);

    }else{
        alert(result.message || '아이디 또는 비밀번호를 확인해주세요.');
    }

   }catch(error){
    console.error('로그인 통신 에러 : ', error);
    alert('서버 통신 오류');
   }
  };




return(
    <div className='flex flex-col gap-4 animate-fade-in'>
        <h2 className='text-2xl text-center mb-4'>로그인</h2>
        <input className='bg-zinc-900 border border-zinc-700 p-2 rounded' name = 'loginId' value = {loginData.loginId} onChange = {handleChange} placeholder='ID' />
        <input className='bg-zinc-900 border border-zinc-700 p-2 rounded' name = 'password' value = {loginData.password} onChange = {handleChange} type="password" placeholder='PASSWORD' />
          <button className='bg-red-800 py-2 rounded' onClick={handleLogin}>입장</button>
          <button onClick={()=>setView('MAIN')} className='text-sm text-zinc-500 underline'>돌아가기</button>
        </div>
)

}
export default Login;