import { useState } from 'react'
import './App.css'

function App() {
  

  return (
    <>
    <div className="container">
      <div className="box">
        <ion-icon name="logo-twitter" id='twitter'></ion-icon>
        <h2>Sign In to Twitter</h2>
        <button><img src="https://pngimg.com/uploads/google/google_PNG19630.png" class='google' alt="" />Sign in with Google</button>
        <button id='last'><ion-icon name="logo-apple" id='apple'></ion-icon>Sign in with Google</button>
        <hr />
        <span>Or</span>
        <input type="text" placeholder='Phone email or username' />
        <button id='next'>Next</button>
        <button id='forget'>Forget Password</button>
        
        <div className="signup">
          <p id='p'>Don't have an account </p>
          <p><a href="#">Sign Up</a></p>
        </div>
        
      </div>
    </div>
    </>
  )
}

export default App
