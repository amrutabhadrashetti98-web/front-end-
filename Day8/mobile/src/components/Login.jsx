import React from 'react'
import "./login.css";
function Login() {
  return (
    <div className='from'>
    <div className='main-container'>
        <div className='container1'>
            <h2>Login from</h2><br/>
            <label htmlFor="">Username</label><br/>
            <input type='text' placeholder='Enter your name'/><br/><br/>
            <label htmlFor="">Password</label><br/>
            <input type='text' placeholder='Enter your password'/><br/><br/>
            <label htmlFor="">Email</label><br/>
            <input type='text' placeholder='Enter your email'/><br/><br/>
        </div>
        </div>
    </div>
  )
}

export default Login