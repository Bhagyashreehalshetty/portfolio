// import "./assets/css/portfolio.css";
import React from "react";
import Navbar from "./Navbar";

import Hero from './Hero';
import About from './About';
import Services from './Services';
import Projects from './Projects';
import Contact from './Contact';
import Footer from './Footer';
import Home from "./Home";
import Clients from "./Clients";
import Feature from "./Feature";

function App(){
  return(
    <>
    <Navbar/>
    
     <Hero/>
    
      <About/>
       <Services/>
       <Clients/>
       <Feature/>
        <Projects/>
         <Contact/>
          <Footer/>
           
    </>
  );
}
export default App;