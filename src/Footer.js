import React from 'react'

export default function Footer() {
  return (
    <div className='footer'>
      <h1>Aiseley</h1>
        <div className='footer-cont'>
            <div className='socialmedia-icon'>
                <a href="#"><i class="fa-brands fa-facebook"></i></a>
                <a href='#'><i class="fa-brands fa-linkedin"></i></a>
                 <a href='#'><i class="fa-brands fa-instagram"></i></a>
            </div>
            <div>
              <ul className='pages'>
                <li><a href='#'>Home</a></li>
                <li><a href='#'>About</a></li>
                <li><a href='#'>Menu</a></li>
                <li><a href='#'>Contact</a></li>
              </ul>
            </div>
            <div>
              <ul className='policies'>
                <li><a href='#'>Privacy Policy</a></li>
                <li><a href='#'>Terms & Conditions</a></li>
                <li><a href='#'>Refund Policy</a></li>
              </ul>
            </div>
        </div>
    </div>
  )
}
