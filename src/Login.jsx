import React, { useState } from 'react'
import './Login.css'
import { useDispatch } from 'react-redux'
import { login } from './features/userSlice'
import { auth } from './firebase'
import { signInWithEmailAndPassword,  createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'

function Logins() {

  const [email, setEmail] = useState('')
  const [password, setpassword] = useState('')
  const [name, setName] = useState('')
  const dispatch = useDispatch()

  const loginToApp=(e)=>{
    e.preventDefault();

    signInWithEmailAndPassword(auth, email, password).then((userCredential) => {
      const user = userCredential.user
      dispatch(
        login({
          email: user.email,
          uid: user.uid,
          displayName: user.displayName,
        })
      );
    }).catch((error) => alert(error.message))
  }

  const register=()=>{
    if(!name){
      alert('Please enter your full name')
    }

    createUserWithEmailAndPassword(auth, email,password).then((userCredential)=>{
      const user = userCredential.user;

      return updateProfile(user, {
        displayName: name,
      });
    })
    .then(()=>{
      dispatch(
        login({
          email: auth.currentUser.email,
          uid: auth.currentUser.uid,
          displayName: auth.currentUser.displayName,
        })
      )
    }).catch((error)=>alert(error.message))

  }

  return (
    <div className='login'>
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/LinkedIn_2021.svg/2560px-LinkedIn_2021.svg.png" 
        alt="" className='login_img'/>
        <h1>Make the most of your professional life</h1>
        
      <div className='login_container'>
        <form>
            <label>Full Name</label>
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
            <label>Email</label>
            <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <label>Password</label>
            <input type="password" value={password} onChange={(e)=>setpassword(e.target.value)} />
            <button type='submt' onClick={loginToApp}>Log in</button>
            
        </form>
        <p>
          Not a member?
          <span className='login_register' onClick={register}>
            Register Now
          </span>
        </p>
      </div>

    </div>
  )
}

export default Logins
