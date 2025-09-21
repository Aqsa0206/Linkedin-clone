
import './App.css'
import { useDispatch, useSelector } from "react-redux"
import { login, logout, selectUser } from "./features/userSlice"
import Logins from "./Login"
import { auth } from "./firebase"
import { useEffect } from "react"
import Profile from "./Profile"
import { Routes, Route } from 'react-router'
import Header from './Header'
import Sidebar from "./Sidebar"
import Feed from "./Feed"
import Widget from "./Widget"

function App() {

  const user = useSelector(selectUser)
  const dispatch = useDispatch();

  useEffect(()=>{
    auth.onAuthStateChanged(userAuth => {
      if(userAuth){
        //user logged in
        dispatch(
          login({
            email: userAuth.email,
            uid: userAuth.uid,
            displayName: userAuth.displayName,
          })
        );
      }
      else{
        //user logged out
        dispatch(logout());
      }
    })
  }, [])

  return (
    <div className="app">
        {!user ? (
          <Logins />
        ) : (
          <>
            <Header /> 
            <Routes>
              <Route path='/' element = {
              <div className="app_body">
                  <Sidebar />
                  <Feed />
                  <Widget />
              </div>
              }
              />
              <Route path='/profile' element= {<Profile />} />
            </Routes> 
          </>
        )}
    </div>
  )
}

export default App
