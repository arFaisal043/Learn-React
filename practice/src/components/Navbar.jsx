import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className='flex justify-between items-center px-10 py-3 bg-emerald-600'>
            <h1 className='font-bold'><Link to="/">LOGO</Link></h1>

            <div className='flex justify-center items-center gap-8'>
                <Link to="/counter">Counter</Link>
                <Link to="/card">Card</Link>
                <Link to="/api">API-Call</Link>
                <Link to="/form">Contact us</Link>
            </div>
        </div>
    );
};

export default Navbar;