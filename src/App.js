import React from 'react';
import Hero from './components/Hero';
import './styles/Hero.css';
import AboutUs from './components/AboutUs';
import './styles/AboutUs.css';
import FeaturedMenu from './components/FeaturedMenu';
import './styles/FeaturedMenu.css';
import OnlineOrder from './components/OnlineOrder';
import './styles/OnlineOrder.css';
import BookTable from './components/BookTable';
import './styles/BookTable.css';
import Specialties from './components/Specialties';
import './styles/Specialties.css';
import BrandChef from './components/BrandChef';
import './styles/BrandChef.css';
import Testimonials from './components/Testimonials';
import './styles/Testimonials.css';
import Locations from './components/Locations';
import './styles/Locations.css';
import Community from './components/Community';
import './styles/Community.css';
import Footer from './components/Footer';
import './styles/Footer.css';
//import TiffinLogo from './components/TiffinLogo';
import './styles/TiffinLogo.css';



function App() {
  return (
    <div className="App">
      <Hero />
      <AboutUs/>
      <FeaturedMenu/>
      <OnlineOrder/>
      <BookTable/>
      <Specialties/>
      <BrandChef/>
      <Testimonials/>
      <Locations/>
      <Community/>
      <Footer/>
      
      {/* //<TiffinLogo/> */}
    </div>
  );
}

export default App;
