import React from 'react'

import Warrior from './Warrior'
import Rogue from './Rogue'
import Wizard from './Wizard'
import Priest from './Priest'

function Battlefield (props) {
  return (
    <div>
      <Warrior />
      <Rogue />
      <Wizard />
      <Priest />
    </div>
  )
}

export default Battlefield
