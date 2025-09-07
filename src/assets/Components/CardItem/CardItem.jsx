import React, { useEffect, useState } from 'react';
import CardItems from './CardItems';

const CardItem = ({ handle4 }) => {
    const [card , setCard]=useState([])
    useEffect(()=>{
        fetch("/Residential.json")
        .then((res)=>res.json())
        .then(data=>setCard(data))
    }, []);
    return (
        <div className='lg:md:grid lg:md:grid-cols-3 lg:md:px-36 lg:md:mt-10'>
            {
                card.map(card1=><CardItems handle4={handle4} card={card1}></CardItems>)
            }
        </div>
    );
};

export default CardItem;