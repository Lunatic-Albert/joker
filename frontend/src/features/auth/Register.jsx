import React , {useState} from 'react';
import {registerUser} from '../../service/authService';


function Register({setView} ){

 const [regData, setRegData] = useState({
    loginId : '',
    password : '',
    nickname : '',
  });
  
  
  const handleRegister = async () => {

    try{
      const response = await registerUser(regData);

      if(response.ok){
        alert('회원가입 완료');
        setView('LOGIN');
      }
    }catch(error){
      console.error('통신 에러:', error);
    }

  }

    const handleChange = (e) => {
    const {name, value} = e.target;
    setRegData({
      ...regData,
      [name] : value,
    });
  };

    return(

         
            <div className='flex flex-col gap-4 animate-fade-in'>
              <h2 className='text-2xl text-center mb-4'>회원가입</h2>
              <input className='bg-zinc-900 border-zinc-700 p-2 rounded' value = {regData.loginId} name = 'loginId' placeholder='사용할 ID' onChange ={handleChange}/>
              <input className='bg-zinc-900 border-zinc-700 p-2 rounded' value = {regData.password} name = 'password' type='password' placeholder='PASSWORD' onChange={handleChange}/>
              <input className='bg-zinc-900 border-zinc-700 p-2 rounded' value = {regData.nickname} name = 'nickname' placeholder='사용할 닉네임' onChange={handleChange}/>
              <button className='bg-red-800 py-2 rounded' onClick = {handleRegister}>가입하기</button>
                     <button onClick={()=>setView('MAIN')} className='text-sm text-zinc-500 underline'>돌아가기</button>
                     </div>
          
    );
}


export default Register;