import React from 'react';

function Lobby({user,onLogout,setView}) {

    return(
        <div className = 'flex flex-col gap-6 animate-fade-in w-full max-w-md mx-auto'>

            {/* 상단 프로필 영역 (마이페이지) */}
                <div className='flex justify-between items-center bg-zinc-900/50 p-4 rounded-lg border border-zinc-800'>
                    
                    <div>
                        <p className='text-xs text-zinc-500 uppercase italic'>Current User</p>
                        <h2 className='text-xl font-bold text-red-600'>{user.nickname}</h2>
                    </div>
                    <button onClick={()=> setView('MYPAGE')}
                        className='text-xs bg-zinc-800 px-3 py-1 rounded hover:bg-zinc-700 transition-all'>
                                    마이페이지
                    </button>

                </div>

            {/* 게임 플레이 (게임 시작) */}
            <div className='flex flex-col gap-2'>
                <button className='w-full py-5 bg-red-800 text-white font-black text-lg rounded shadow-[0_0_20px_rgba(153,27,27,0,4)] hover:bg-red-700 transition-all'>
                    GAME START
                    <span className='block text-[10px] font-normal opacity-70 italic'>랜덤 매칭 또는 친구와 플레이</span>
                </button>
                <button className='w-full py-3 bg-zinc-800 text-zinc-300 font-bold rounded hover:bg-zinc-700 transition-all'>
                    OFFLINE MODE
                </button>
            </div>

            {/* 세계관 & 커뮤니티 */}
            <div className = 'grid grid-cols-2 gap-3'>
                <button 
                onClick = {() => setView('STORY')}
                className='flex flex-col items-center justify-center p-4 bg-zinc-900 border border-zinc-800 rounded hover:border-red-900 transition-all'>
                    <span className='text-2xl mb-1'>📖</span>
                    <span className='text-sm font-bold'>직업별 스토리</span>
                </button>

            <button
            onClick ={()=>setView('FRIENDS')}
            className='flex flex-col items-center justify-center p-4 bg-zinc-900 border border-zinc-800 rounded hover:border-red-900 transition-all'>
                 <span className='text-2xl mb-1'>👥</span>
                 <span className='text-sm font-bold'>친구 목록 / 검색</span>

            </button>
            </div>

            <button
            onClick={onLogout}
            className='mt-4 text-xs text-zinc-700 hover:text-zinc-400 underline text-center uppercase tracking-widest'>
                로그아웃
            </button>

        </div>
    );

}

export default Lobby;