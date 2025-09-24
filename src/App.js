
import './App.css';
import Header from './Header';
import Footer from './Footer';
import Card from './Card';
import Button from './Button';
import Form from './Form';

function App() {
  return (
    <div>
      <Header/>
      {/* header section */}
      <div id='home' className='container'>
        <h1>Welcome to Aiseley!</h1>
        <p>Where taste meets happiness – Fresh, Delicious, and Made with Love.</p>
        <Button/>
      </div>

      {/* About us */}
      <div id='about' className='about'>
        <h1 className='about-head'>About Us</h1>
        <div className='about-cont'>
            <p>Aiseley was founded with a simple mission – to bring people together through food. We believe that good food creates good memories, and that’s why our chefs carefully prepare every meal with high-quality ingredients and unique recipes. From quick bites to full-course meals, we aim to satisfy every craving.
Our cozy atmosphere, friendly staff, and mouth-watering menu make Aiseley the perfect place for family dinners, friendly hangouts, or even a quick solo meal. For us, food is not just about taste, it’s about sharing happiness.”</p>
        
          <img src='./assets/restaurant.jpg' width={300} height={350} alt='about us'/>
        </div>
        
      </div>

      {/* Card section */}
      <div id='menu' className='Card'>
        <h1 className='card-head'>Our Menu</h1>
      <div className='crd'>
      <Card img="./assets/pizza.jpg" alt="pizza"  title="Pizza" description="Cheesy and fresh Pizza"/>
      <Card img="./assets/chicken tikka biryani.jpg" alt="chicken biryani"title="Chicken Biryani" description="Spicy chicken biryani with raita."/>
      <Card img="./assets/burger.jpg" alt="Burger" title="Burger" description="Beef burger with fries."/>
      <Card img="./assets/club-sandwich.jpg" alt="club sandwich" title="Club sandwich" description="Sandwich with veggies & chicken."/>
      </div>
      </div>
      <Form/>
    <Footer/>
    </div>
  );
}

export default App;
