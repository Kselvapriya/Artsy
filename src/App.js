import React from 'react'
import Navbar from './Layout/Navbar'
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Shop from './Pages/Shop';


import Login from './Pages/Login';

import Homedecor from './Pages/Homedecor';
import Artwork from './Pages/Artwork';
import Accessories from './Pages/Accessories';
import Navbar2 from './Layout/Navbar2';
import ContactUs from './Pages/ContactUs';
import SignUp from './Pages/SignUp';
import Hd1sp from './Subpage/Hd1sp';
import Hd2sp from './Subpage/Hd2sp';
import Hd3sp from './Subpage/Hd3sp';
import Hd4sp from './Subpage/Hd4sp';
import Hd5sp from './Subpage/Hd5sp';
import Hd6sp from './Subpage/Hd6sp';
import Hd7sp from './Subpage/Hd7sp';
import Hd8sp from './Subpage/Hd8sp';
import Hd9sp from './Subpage/Hd9sp';
import A1sp from './Subpage/A1sp';
import A2sp from './Subpage/A2sp';
import A3sp from './Subpage/A3sp';
import A4sp from './Subpage/A4sp';
import A5sp from './Subpage/A5sp';
import A6sp from './Subpage/A6sp';
import A7sp from './Subpage/A7sp';
import A8sp from './Subpage/A8sp';
import A9sp from './Subpage/A9sp';
import Aw1sp from './Subpage/Aw1sp';
import Aw2sp from './Subpage/Aw2sp';
import Aw3sp from './Subpage/Aw3sp';
import Aw4sp from './Subpage/Aw4sp';
import Aw5sp from './Subpage/Aw5sp';
import Aw6sp from './Subpage/Aw6sp';
import Aw7sp from './Subpage/Aw7sp';
import Aw8sp from './Subpage/Aw8sp';
import Aw9sp from './Subpage/Aw9sp';
import Buy from './Buynow/Buy';
import Gpay from './Buynow/Gpay';
import Phonepay from './Buynow/Phonepay';
import Succes from './Buynow/Success';
import Newcollections from './Pages/Newcollections';

const App = () => {
  return (
    <div>
   
    <BrowserRouter>
    <Navbar/>
    <Navbar2/>
    
    
    <Routes>
    <Route path='/' element={<Shop/>}/>
    <Route path='/homedecor' element={<Homedecor/>}/>
    <Route path='/artwork' element={<Artwork/>}/>
    <Route path='/accessories' element={<Accessories/>}/>
    <Route path ='/latest' element={<Newcollections/>}></Route>
    <Route path='/contactus' element={<ContactUs/>}/>
    <Route path='/signin' element={<SignUp/>}/>
  
    <Route path='/login' element={<Login/>}/>
    <Route path='/hd1sp' element={<Hd1sp/>}/>
    <Route path='/hd2sp' element={<Hd2sp/>}/>
    <Route path='/hd3sp' element={<Hd3sp/>}/>
    <Route path='/hd4sp' element={<Hd4sp/>}/>
    <Route path='/hd5sp' element={<Hd5sp/>}/>
    <Route path='/hd6sp' element={<Hd6sp/>}/>
    <Route path='/hd7sp' element={<Hd7sp/>}/>
    <Route path='/hd8sp' element={<Hd8sp/>}/>
    <Route path='/hd9sp' element={<Hd9sp/>}/>
    <Route path='/A1sp' element={<A1sp/>}/>
    <Route path='/A2sp' element={<A2sp/>}/>
    <Route path='/A3sp' element={<A3sp/>}/>
    <Route path='/A4sp' element={<A4sp/>}/>
    <Route path='/A5sp' element={<A5sp/>}/>
    <Route path='/A6sp' element={<A6sp/>}/>
    <Route path='/A7sp' element={<A7sp/>}/>
    <Route path='/A8sp' element={<A8sp/>}/>
    <Route path='/A9sp' element={<A9sp/>}/>
    <Route path='/Aw1sp' element={<Aw1sp/>}/>
    <Route path='/Aw2sp' element={<Aw2sp/>}/>
    <Route path='/Aw3sp' element={<Aw3sp/>}/>
    <Route path='/Aw4sp' element={<Aw4sp/>}/>
    <Route path='/Aw5sp' element={<Aw5sp/>}/>
    <Route path='/Aw6sp' element={<Aw6sp/>}/>
    <Route path='/Aw7sp' element={<Aw7sp/>}/>
    <Route path='/Aw8sp' element={<Aw8sp/>}/>
    <Route path='/Aw9sp' element={<Aw9sp/>}/>
    
    <Route path='/buy' element={<Buy/>}/>
   
    <Route path='/gpay' element={<Gpay/>}/>
    <Route path='/phnp' element={<Phonepay/>}/>
    <Route path='/success' element={<Succes/>}/>
     



    </Routes>
    
    
    </BrowserRouter>
    </div>
  )
}

export default App