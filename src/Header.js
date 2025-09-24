import React from 'react'

export default function Header() {
  return (
    <div className='navbar'>
        <h1>Aiseley</h1>
        <ul className='pagelist'>
            <li><a href='#home'>Home</a></li>
            <li><a href='#about'>About</a></li>
            <li><a href='#menu'>Menu</a></li>
            <li><a href='#contact'>Contact</a></li>
        </ul>
        <div className='button'>
            <button>Login</button>
            <button>Sign up</button>
        </div>
    </div>
  )
}
