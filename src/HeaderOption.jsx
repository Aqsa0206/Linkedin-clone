import React from 'react'
import './HeaderOption.css'
import { Avatar } from '@mui/material'

function HeaderOption({avatar, Icon, text, onClick }) {
  return (
    <div onClick={onClick} className='headerOption'>
        {Icon && <Icon className = "headerOption_icon"/> }
        {avatar && (
            <Avatar className='headerOption_icon' src={avatar} />
        )}
        <h3 className='headerOption_text'>{text}</h3>

    </div>
  )
}

export default HeaderOption
