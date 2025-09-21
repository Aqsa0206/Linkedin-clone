import React from 'react'
import './InputOption.css'
import { colors } from '@mui/material'

function InputOption({Icon, title, color}) {
  return (
    <div className='inputOption'>
      <Icon style = {{color: color}} />
      <p>{title}</p>
    </div>
  )
}

export default InputOption
