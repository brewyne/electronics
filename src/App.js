import './App.css';
import Addproduct from './components/Addproduct';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom';
import Getproduct from './components/Getproduct';
import Mpesapayment from './components/Mpesapayment';
import Signin from './components/Signin';
import Signup from './components/Signup';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Videos from './components/Videos';


function App() {
  return (<BrowserRouter>
    <div className="App">
      {/* navbar goes here  */}
      <Navbar/>
      <header className="">
        <h1>soko garden</h1>

      </header>
     {/* Navigation  */}
      <nav>

        <Link to="/signup" className='btn btn-outline m-2 text-warning'>Signup</Link>
        <Link to="/signin" className='btn btn-outline m-2 text-warning'>Signin</Link>
        {/* <Link to="/mpesa" className='btn btn-outline m-2 text-warning'>Mpesapayment</Link> */}
        <Link to="/" className='btn btn-outline m-2 text-warning'>Getproduct</Link>
        <Link to="/addproduct" className='btn btn-outline m-2 text-warning'>Addproduct</Link>
     </nav>
      {/* routesgoes here  */}
      <Routes>

        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/mpesa' element={<Mpesapayment/>}/>
        <Route path='/' element={<Getproduct/>}/>
        <Route path='/addproduct' element={<Addproduct/>}/>
        <Route path='/videos' element={<Videos/>}/>


      </Routes>



      {/* footer goes here  */}
      <Footer/>



     
    </div>
  </BrowserRouter>
  );
}

export default App;
