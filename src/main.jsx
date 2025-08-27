
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter ,  Routes , Route} from "react-router-dom";
import LandingPage from './LandingPage/LandingPage'
import Login from './LoginScreen/Login'
import Welcome from './LandingPage/Welcome';
import Signup from './SignUp/Signup';
import Profile from './Profile/Profile';


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
   <Routes>
    <Route path='/' element={<LandingPage/>}/>
    <Route path='/welcome' element={<Welcome/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/Signup' element={<Signup/>}/>
    <Route path='/Profile' element={<Profile/>}></Route>
   </Routes>
  </BrowserRouter>
)

