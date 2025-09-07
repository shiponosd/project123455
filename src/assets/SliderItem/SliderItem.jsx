import React from 'react';

const SliderItem = () => {
    return (
        <div className='lg:px-14 lg:md:mt-10 mt-5 md:14 px-2'>
            <div className="carousel w-full">
  <div id="slide1" className="carousel-item relative w-full">
    <img
      src="/public/img1.jpg"
      className="w-full lg:h-[600px] md:h-[600px] " />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide4" className="btn btn-circle">❮</a>
      <a href="#slide2" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide2" className="carousel-item relative w-full">
    <img
     src="/public/img2.jpg"
      className="w-full  lg:h-[600px] md:h-[600px] " />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide1" className="btn btn-circle">❮</a>
      <a href="#slide3" className="btn btn-circle">❯</a>
    </div>
  </div>
  <div id="slide3" className="carousel-item relative w-full">
    <img
      src="/public/img3.jpg"
      className="w-full lg:h-[600px] md:h-[600px]" />
    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
      <a href="#slide3" className="btn btn-circle">❮</a>
      <a href="#slide1" className="btn btn-circle">❯</a>
    </div>
  </div>
  
</div>
        </div>
    );
};

export default SliderItem;