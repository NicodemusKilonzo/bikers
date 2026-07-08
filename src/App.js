import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';


import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Makepayment from './components/Makepayment';
import Footer from './components/Footer';
import BikeChatbot from './components/BikeChatbot';
import Cart from './components/Cart';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';


function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="App" style={{ paddingTop: '48px' }}>
            <header className="App-header">
              <div className='header'>
                {/* header image removed per request */}
              </div>

            </header>

            <Navbar />
            <Routes>
              <Route path='/' element={<Getproduct />} />
              <Route path='/Signup' element={<Signup />} />
              <Route path='/Signin' element={<Signin />} />
              <Route path='/addproduct' element={<Addproduct />} />
              <Route path='/cart' element={<Cart />} />
              <Route path='/makepayment' element={<Makepayment />} />



            </Routes>
            <BikeChatbot />

          </div>
        </CartProvider>
      </AuthProvider>






























    </Router>
  );
}

export default App;
