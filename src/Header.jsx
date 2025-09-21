import React, { useState } from 'react'
import SearchIcon from '@mui/icons-material/Search'; 
import HomeIcon from '@mui/icons-material/Home';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import ChatIcon from '@mui/icons-material/Chat';
import NotificationsIcon from '@mui/icons-material/Notifications';
import './Header.css'   
import HeaderOption from './HeaderOption';
import { useDispatch, useSelector } from 'react-redux';
import { logout, selectUser } from './features/userSlice';
import { auth } from './firebase';
import { Avatar } from '@mui/material';
import { NavLink, useNavigate, Routes, Route } from 'react-router';
import Profile from './Profile';

function Header() {

  const navigate = useNavigate();

  const [openDropdown, setDropdown] = useState(false);
  const dispatch = useDispatch()
  const user = useSelector(selectUser);

  const logoutOfApp = () =>{


    dispatch(logout())
    auth.signOut();
  }

  return (

    <div className = "header">
      
      <div className = "header_left">
        <img src="https://img.icons8.com/?size=100&id=13930&format=png&color=000000" 
        alt="" />

        <div className= "header_search">
          <SearchIcon />
          <input type='text' />
        </div>

      </div>

      <div className = "header_right">
        <NavLink to="/">
          <HeaderOption Icon= {HomeIcon}  text = "Home"/>
        </NavLink>
        <HeaderOption Icon= {SupervisorAccountIcon}  text = "My Network"/>
        <HeaderOption Icon= {BusinessCenterIcon}  text = "Jobs"/>
        <HeaderOption Icon= {ChatIcon}  text = "Messaging"/>
        <HeaderOption Icon= {NotificationsIcon  }  text = "Notifications"/>

        <div className="header_me">
          <div onClick={()=>setDropdown(!openDropdown)}>
            <HeaderOption 
            avatar="https://www.google.com/url?sa=i&url=https%3A%2F%2Fpixabay.com%2Fimages%2Fsearch%2Fuser%2520icon%2F&psig=AOvVaw02sGqz54xw7NsegweQ14cs&ust=1756576572073000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMiJ6_LLsI8DFQAAAAAdAAAAABAo" 
            text='me'
            />
          </div>
          {
            openDropdown && (
              <div className="header_dropdown">
                 <div className='header_dropdown_top'>

                  <Avatar className='dropdown_avatar'/>
                  <h2>{user.displayName}</h2>
                  </div>

                  <div className='dropdown_top_info'>
                    <p>{user.email}</p>
                    <p>Lahore, Punjab</p>
                  </div>

                <div className="header_dropdown_bottom">
                  
                 <NavLink to="/profile" >
                  <button>View Profile</button>
                 </NavLink> 
                  <button onClick={logoutOfApp}>Sign Out</button>
                </div>
                
              </div>
            )
          }
        </div>
      </div>


    </div>
  )
}

export default Header


//rfce shortcut for structure, using extension "ES7 react/redux/GraphQL/React-native snippets