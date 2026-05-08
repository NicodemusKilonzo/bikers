import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';


import { BrowserRouter,Routes,Route,NavLink } from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/Signin'; 
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Makepayment from './components/Makepayment';
import Footer from './components/Footer';
import BikeChatbot from './components/BikeChatbot';
   

function App() {
  return (
    <BrowserRouter>
    
    <div className="App">
      <header className="App-header  bg-dark">
    <div className='header'>
        <img src="images/Nickoow.png" alt="logo"  width= "125px" height="125px"/>
        <h1 className='tinos-bold-italic'>  BIKERS GARAGE</h1>

    </div>
 
      </header>

    <nav>
     
<NavLink to="/" className="nav-NavLink btn bg-warning  text-light" activeClassName="active" end>
                Home
              </NavLink>
              <NavLink to="/addproduct" className="nav-NavLink  btn bg-info text-light" activeClassName="active">
                Add Product
              </NavLink>
              <NavLink to="/signup" className="nav-NavLink btn bg-success text-light" activeClassName="active">
                Signup
              </NavLink>
              <NavLink to="/signin" className="nav-NavLink btn bg-dark text-light" activeClassName="active">
                Signin
              </NavLink>

    </nav>
    <Routes>
      <Route path='/' element ={<Getproduct/>} />
      <Route path='/Signup' element={<Signup/>} />
      <Route path='/Signin' element ={<Signin/>} />
      <Route path='/addproduct' element ={<Addproduct/>} />
      <Route path='/makepayment' element ={<Makepayment/>} />



    </Routes>
    <BikeChatbot/>
    
    </div>
    
























    

  


    </BrowserRouter>
  );
}

export default App;
