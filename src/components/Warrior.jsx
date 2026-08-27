import React from 'react'
import Character from './Character'
//
import image from '../assets/warrior-healthy.png'

function Warrior (props) {
  return (
    <>
      <Character healthy={image} />
    </>
  )
}

export default Warrior
