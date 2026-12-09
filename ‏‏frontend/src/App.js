// import logo from './logo.svg';
import './App.css';
import Login from './Login';
import Dent from './dentists'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import Header from './header';
// import './all.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
// import { Tooltip, Toast, Popover } from 'bootstrap';
function App() {
  return (
    <div>
      <Header></Header>
      <Dent></Dent>
      {/* <Login></Login> */}
    </div>

  );
}

export default App;
