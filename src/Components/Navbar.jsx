import React from 'react'

function Navbar({switchTheme , theme  }) {
  return (
    <>
       <nav className='bg-gray-700 py-3.5 px-5 text-white font-bold flex items-center justify-between text-lg '>
        Rating App
              <button onClick={() => switchTheme()} className='bg-gray-300 p-1 text-black rounded-md ' >{theme ? "Light Mode" : "Dark Mode"}</button>
              
        
      </nav>
    </>
  )
}

export default Navbar
