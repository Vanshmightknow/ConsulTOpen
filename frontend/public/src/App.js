import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Home from './pages/Home';
import Contact from './pages/Contact';
import Book from './pages/Book';
import Admin from './pages/Admin';
import Login from './pages/Login';

function App(){
  return (
    <>
      <Nav />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/book" element={<Book/>} />
          <Route path="/admin" element={<Admin/>} />
          <Route path="/login" element={<Login/>} />
        </Routes>
      </div>
    </>
  );
}

export default App;
