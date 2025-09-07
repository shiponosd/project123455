import React from 'react';
import Roots from './Roots';
import { Outlet } from 'react-router-dom';
import SliderItem from '../../SliderItem/SliderItem';

const Root = () => {
    return (
        <div>
            <Roots></Roots>
            <Outlet></Outlet>
           
        </div>
    );
};

export default Root;