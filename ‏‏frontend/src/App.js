// import logo from './logo.svg';
import './App.css';
import Login from './Login';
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
      {page==="home" &&(<div><Header setpage={setpage}/> <Dentists/></div>)}
      {/* <Login></Login> */}
      {page==="signin" &&(<Signin setpage={setpage}/>)}
      {page==="signup" &&(<Signup setpage={setpage}/>)}
      
      
    </div>
//     <div class="align-items-center justify-content-center">
//      <nav class="navbar md:navbar-expand bg-1">
//   <div class="container-fluid">
//     <a class="navbar-brand" href="#">Navbar</a>
//     <button class="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-expanded="false" aria-label="Toggle navigation">
//       <span class="navbar-toggler-icon" aria-hidden="true"></span>
//     </button>
//     <dialog class="drawer drawer-end" tabindex="-1" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
//       <div class="drawer-header">
//         <h5 class="drawer-title" id="navbarDrawerLabel">Menu</h5>
//         <button type="button" class="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
//       </div>
//       <div class="drawer-body mb-2 md:mb-0">
//         <ul class="nav navbar-nav me-auto">
//           <li class="nav-item">
//             <a class="nav-link active" aria-current="page" href="#">Home</a>
//           </li>
//           <li class="nav-item">
//             <a class="nav-link" href="#">Link</a>
//           </li>
//           <li class="nav-item">
//             <button class="nav-link" type="button" data-bs-toggle="menu" aria-expanded="false">
//               Menu
//             </button>
//             <div class="menu">
//               <a class="menu-item" href="#">Action</a>
//               <a class="menu-item" href="#">Another action</a>
//               {/* <hr class="menu-divider"> */}
//               <a class="menu-item" href="#">Something else here</a>
//             </div>
//           </li>
//           <li class="nav-item">
//             <a class="nav-link disabled" aria-disabled="true">Disabled</a>
//           </li>
//         </ul>
//         <form class="hstack gap-2" role="search">
//           <input class="form-control" type="search" placeholder="Search" aria-label="Search"/>
//           <button class="btn-solid btn-icon theme-secondary" type="submit">
//             <svg class="bi" width="16" height="16"><use href="#search" /></svg>
//           </button>
//         </form>
//       </div>
//     </dialog>
//   </div>
// </nav>
// <div class="form-field align-items-center justify-content-center">
//   <input class="radio" name="radios" type="radio" id="radioLabel" />
//   <label for="radioLabel">First example radio</label>
// </div>
// <div class="form-field">
//   <input class="radio" name="radios" type="radio" id="radioLabel2" />
//   <label for="radioLabel2">Second example radio</label>
// </div>
//       <div class="alert theme-success" role="alert">
//   <p>A simple success alert—check it out!</p>
// </div>
// <FontAwesomeIcon icon={faGithub} />
//       {/* <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header> */}
//       <div class="alert theme-primary " role="alert">
//   <p>A simple primary alert—check it out!</p>
// </div>
//     </div>
  );
}

export default App;
