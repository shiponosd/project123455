import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const UserDetails = () => {
     const {id}=useParams();
    const [cardItem1,setCardItem1]=useState(null);
    useEffect(()=>{
      fetch("/public/Residential.json")
      .then(res=>res.json())
      .then(data => {
        const found = data.find(item => item.id === parseInt(id));
        setCardItem1(found);
      });
    },[id])
    if (!cardItem1) {
        return <div>Loading...</div>;
    }
    const { estate_title,image,segment_name,status, location, price, description,facilities } = cardItem1;

    return (
        <div className='text-black justify-center items-center flex mt-10'>
            <div className="card bg-base-100 image-full w-[600px] h-[600px] shadow-sm">
  <figure>
    <img
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body space-y-3">
    <h2 className="card-title text-2xl font-bold">{estate_title}</h2>
    <p>{description}</p>
    <h1 className='text-2xl'>{status}</h1>
     <ul className="list-disc flex gap-5 ml-5">
  {facilities.map((item, index) => (
    <li key={index}>{item}</li>
  ))}
</ul>
    <div className="text-3xl font-bold">
        <h1>{segment_name}</h1>
        <h1>{location}</h1>
        
    </div>
    <h1 className='text-4xl'>{price}</h1>
  </div>
</div>
        </div>
    );
};

export default UserDetails;