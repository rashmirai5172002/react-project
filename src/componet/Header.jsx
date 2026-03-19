// import React, { Component } from 'react'

// export default class Header extends Component {
//   render() {
//     return (
//       <div>Header</div>
//     )
//   }  
// }

import { useState } from 'react'
function Header(){
  const [text,setText] = useState("Hello Rashmi");

  function changeText(){
    setText("Welcome to React ");
  }

  return(
    <div>
      <h1>{text}</h1>

      <button onClick={changeText}>Click Me</button>
    </div>
  );
}
export default Header;
