import React from 'react';

function Main(
    {setView}
)
{
    return(
        
         <div className='flex flex-col gap-4'>
            <h1 className='text-4xl text-center mb-8 tracking-tighter text-white uppercase italic'>
              The Joker
            </h1>
            <button
            onClick={()=> setView('LOGIN')}
            className='w-full py-3 border border-red-900 bg-transparent hover:bg-red-900 hover:text-white transition-all duration-300 rounded'>
              로그인
            </button>

            <button
            onClick={()=>setView('REGISTER')}
            className = "w-full py-3 bg-red-800 text-white hover:bg-red-700 transition-all duration-300 rounded font-bold">
              회원가입
            </button>
            </div>


    )
}

export default Main;