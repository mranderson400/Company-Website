import React from 'react';
import './App.css';
import { NavBar } from './components/NavBar';
import {Routes, Route} from 'react-router-dom';
import { Home } from './components/Home';
import FollowingNav from './components/FollowingNavBar';
import {Mobile} from './components/Mobile';
import { FormSubmit } from './components/FormSubmit';
import { ScheduleCall } from './components/ScheduleCall';
import { AboutUs } from './components/AboutUs';
import { Welcome } from './components/Welcome';
import Footer from './components/Footer';
import { ContactUs } from './components/ContactUs';



function App() {
  return (
    <div className="App">
      <NavBar/>
      <FollowingNav/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/services/mobile' element={<Mobile/>}/>
        <Route path='/submit' element={<FormSubmit/>}/>
        <Route path='/company' element={<AboutUs/>}/>
        <Route path='/welcome' element={<Welcome/>}/>
        <Route path='/schedule-call' element={<ScheduleCall/>}/>
        <Route path='/company/contact' element={<ContactUs/>}/>
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;
