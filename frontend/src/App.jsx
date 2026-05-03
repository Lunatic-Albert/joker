import React, {useState, useEffect} from 'react';
import './App.css';

import Layout from './components/Layout.jsx';
import Register from './features/auth/Register';
import Login from './features/auth/Login';
import Main from './features/lobby/Main';
import Lobby from './features/lobby/Lobby.jsx'; 
import MyPage from './features/lobby/MyPage.jsx';

function App(){

  const [view, setView] = useState('MAIN'); // main, login, register
  const [user, setUser] = useState(null);

 // 처음 실행될때 저장된 유저 정보가 있는지 확인
  useEffect(()=>{
    const savedUser = localStorage.getItem('user');
    if(savedUser){
      setUser(JSON.parse(savedUser));
      setView('LOBBY');
    }
  },[]);


  const onLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setView('LOBBY');
  };

  const onLogout = () => {
    if(window.confirm('로그아웃 하시겠습니까?')){
    setUser(null);
    localStorage.removeItem('user');
    setView('MAIN');
  }
  };

  return(
<Layout>
 
        {view ==='MAIN' && (<Main setView = {setView}/>)}

        {view === 'LOBBY' && user && (
        <Lobby user={user} onLogout={onLogout} setView={setView}/>
        )}
        
        {/*컴포넌트 분기점. 차후 수정 필요*/}

        {view === 'LOGIN' && (<Login setView = {setView} onLoginSuccess ={onLoginSuccess}/>)}
      
        {view === 'REGISTER' && (<Register setView = {setView}/>)}
        
        {view === 'MYPAGE' && user && (
          <MyPage user={user} setUser={setUser} setView={setView} />
        )}


</Layout>
 )


}

export default App;