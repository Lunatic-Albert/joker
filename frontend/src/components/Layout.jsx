import React from 'react';

function Layout ({children}){
    return(
  <div 
  style={{ 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    justifyContent: 'center', 
    minHeight: '100vh', 
    backgroundColor: 'black', 
    color: '#e5e7eb', // text-gray-200 색상
    padding: '1rem'
  }}
>
      {/*로고 영역*/}

    <div className="mb-12 transition-transform hover:scale-105 duration-500">
    <div className = "w-56 h-56 md:w-64 md:h-64 border-2 border-red-900 flex flex-col items-center justify-center rounded-full shadow-[0_0_50px_rgba(153,27,27,0.4)]">
    <span className = "text-red-700 text-xl font-bold tracking-widest text-center">

    <img src = "/표지.png" alt = "표지" className="w-24 md:w-32 h-auto object-contain opacity-80"/>
    </span>

    </div>
    
      </div>

      <div className = "w-[90%] max-w-sm px-2">
        {children}
      </div>

          <footer className='absolute bottom-8 text-zinc-700 text-xs tracking-widest'>
            <br/>
          &copy; 2026 THE JOKER PROJECT. ALL RIGHTS RESERVED.
          </footer>

    </div>

    )
}

export default Layout;