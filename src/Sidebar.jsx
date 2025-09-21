import React from 'react'
import './Sidebar.css'
import { Avatar } from '@mui/material'
import TurnedInIcon from '@mui/icons-material/TurnedIn';
import GroupsIcon from '@mui/icons-material/Groups';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import EventNoteIcon from '@mui/icons-material/EventNote';
import { useSelector } from 'react-redux';
import { selectUser } from './features/userSlice';

function Sidebar() {

  const user =useSelector(selectUser)

  return (
    <div className='sidebar'>

      <div className="sidebar_top">
        <img src="https://plus.unsplash.com/premium_photo-1661878265739-da90bc1af051?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGF0YSUyMHNjaWVuY2V8ZW58MHx8MHx8fDA%3D" 
        alt="" />
        <Avatar className='sidebar_avatar'/>
        <h2>{user.displayName}</h2>
        <p>{user.email}</p>
      </div>      

      <div className="sidebar_stats">
        <div className="sidebar_stat">
          <p>Profile viewers</p>
          <p className='stat_num'>2945</p>
        </div>

        <div className="sidebar_stat">
          <p>Post impressions</p>
          <p className='stat_num'>1150</p>
        </div>
      </div>

      <div className="sidebar_bottom">
        <div className="bottom_items">
          <TurnedInIcon />
          <p>Saved Items</p>
        </div>

        <div className="bottom_items">
          <GroupsIcon />
          <p>Groups</p>
        </div>

        <div className="bottom_items">
          <NewspaperIcon />
          <p>Newsletters</p>
        </div>

        <div className="bottom_items">
          <EventNoteIcon />
          <p>Events</p>
        </div>
      </div>

    </div>
  )
}

export default Sidebar
