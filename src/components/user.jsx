import React from 'react'



const User = (props) => {
  return (
    <>
    <div className="userContainer">
      <h2 id="userName">{props.userName}</h2>
      <p id="userDescription">{props.descp}</p>
      <img id="userImage" src="profile2.png" alt="User" />
      <p>{props.userContainer}</p>    </div>
    </>
  )
}

export default User
