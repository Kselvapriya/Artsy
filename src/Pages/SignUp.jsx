import React from 'react'
import '../CSS/Login.css'
import { Link } from 'react-router-dom'
const SignUp = () => {
    

    const handleSubmit=()=>{
        alert('Signup successfull');
    }
    return(
        <div className='login'>
          <form onSubmit={handleSubmit}>
         <div className="login-container">
         <h1>Sign Up</h1>
         <div className="login-fields">
         <input type="text" placeholder='Your Name' required />
         <input type="email" placeholder='Email Address' required/>
         <input type="password" placeholder='Password' required/>
         </div>
        <button type ="submit"> <Link to='/'>Continue </Link></button>
         <p className="login-login">Already have an account? <span><Link to='/login'>Log in</Link></span></p>
         <div className="login-agree">
            <input type="checkbox" name='' id='' />
            <p>By continuing, i agree to the terms of use & privacy policy.</p>
         </div>
         </div>
         </form>
        </div>
    )
}

export default SignUp