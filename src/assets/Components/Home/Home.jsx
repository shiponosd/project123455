import React, { useState } from 'react';
import SliderItem from '../../SliderItem/SliderItem';
import CardItem from '../CardItem/CardItem';
import Footer from '../footer';

const Home = () => {
    const [cartItem,setCartItem]=useState([])
    const handle4=( cart )=>{
        const newItem=[...cartItem, cart]
    setCartItem(newItem)
    }
    return (
        <div className='text-black'>
             <SliderItem></SliderItem>
             <CardItem handle4={handle4}></CardItem>
             <Footer></Footer>
        </div>
    );
};

export default Home;