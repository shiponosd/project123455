import React from 'react';
import { Link } from 'react-router-dom';

// A functional component to display a real estate property card.
// It destructures the 'card' prop to access individual property details.
const CardItems = ({ card ,handle4}) => {
  // console.log(card); // This line can be removed in production
  
  // Destructure properties from the 'card' object for cleaner code
  const {
   id,
    image,
    area,
    description,
    estate_title,
    location,
    price,
    segment_name
  } = card;

  return (
   
    <div className='p-4'>
      {/* The main card container with modern styling */}
      <div className='bg-white rounded-lg shadow-xl overflow-hidden transform transition-transform duration-300 hover:scale-105'>
        {/* Property image */}
        <img 
          src={image} 
          alt={estate_title} 
          className='w-full h-56 object-cover object-center' 
        />
        
        {/* Card content section */}
        <div className='p-6 space-y-4'>
          {/* Main title of the property */}
          <h2 className='text-2xl font-bold text-gray-800'>{estate_title}</h2>
          
          {/* Property description with a light gray color */}
          <p className='text-gray-600 leading-relaxed'>{description}</p>
          
          {/* Segment and area section */}
          <div className='flex justify-between items-center text-sm font-semibold text-white bg-gray-700 p-3 rounded-md'>
            <span className='capitalize'>{segment_name}</span>
            <span>{area}</span>
          </div>

          {/* Price and location details with distinct styling */}
          <div className='pt-2 space-y-2'>
            <div className='flex items-center text-lg font-bold text-green-700'>
              <span className='mr-2'>৳</span>
              <span>{price}</span>
            </div>
            <div className='flex items-center text-gray-500'>
              <span>{location}</span>
            </div>
            <Link to={`/user12/${id}`}>
             <button onClick={()=>handle4(card)} className='bg-green-700 px-5 w-full py-4 text-2xl text-white rounded-3xl'>Show Details....</button>
             </Link>
          </div>
        </div>
      </div>
    </div>
    
  );
};

export default CardItems;