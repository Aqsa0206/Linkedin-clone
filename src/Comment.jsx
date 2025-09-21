import React, { forwardRef } from 'react'
import './Comment.css'
import { Avatar } from '@mui/material'

const Comment = forwardRef(({id, name, description, message}, ref) => {
  return (
    <div ref={ref} className='comment'>
      <div className="comment_header">
        <Avatar className='comment_avatar'>{name[0]}</Avatar>
        <div className="comment_info">
            <h3>{name}</h3>
            <p>{description}</p>
        </div>
      </div>

      <div className="comment_body">
        <p>{message}</p>
      </div>

    </div>
  )
})

export default Comment
