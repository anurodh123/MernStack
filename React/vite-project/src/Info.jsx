import React from 'react'

const Info = ({name, surname, age}) => {
  return (
    <div>
        <p>Best player in the world is {name} {surname}.</p>
        <p>His age is {age}.</p>
    </div>
  )
}

export default Info