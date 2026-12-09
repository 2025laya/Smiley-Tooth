// import logo from './logo.svg';
import './App.css';
import Login from './Login';
import Dent from './dentists'
import Signin from './signin'
import Signup from './signup'
import Dentists from './dentists';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import Header from './header';
// import './all.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { useState } from 'react';
// import { Tooltip, Toast, Popover } from 'bootstrap';
function App() {
  const [page,setpage]=useState("home")
  return (
    <div>
      <Header></Header>
      <Dent></Dent>
      {/* <Login></Login> */}
      {page==="home" &&(<div><Header setpage={setpage}/> <Dentists/></div>)}
      {/* <Login></Login> */}
      {page==="signin" &&(<Signin setpage={setpage}/>)}
      {page==="signup" &&(<Signup setpage={setpage}/>)}
    </div>

  );
}

export default App;
