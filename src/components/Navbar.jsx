import React, { use } from 'react';
import Container from './Container';
import { Link, NavLink } from 'react-router';
import ThemeToggle from './ThemeToggle';
import { ShoppingCart } from 'lucide-react';
import { CartContext } from '../providers/CartContext';


const Navbar = () => {

   const {cart, setCart} = use(CartContext)
    // console.log(contextValue);

    return (
        <div className="navbar bg-base-100 shadow-sm">
            <Container>
                <div className="navbar">
                    <div className="navbar-start">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                <li><Link to='/home'>Home</Link></li>
                                <li><Link to='/about'>About</Link></li>
                                <li><Link to='/contact'>Contact</Link></li>
                                {/* <li><Link to='/cart'>Cart</Link></li> */}
                            </ul>
                        </div>
                        <a className="btn btn-ghost text-xl">daisyUI</a>
                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1 font-semibold">
                            <li><NavLink className={({isActive}) => isActive? 'font-bold underline bg-red-200' : ''} to='/home'>Home</NavLink></li>
                            <li><NavLink className={({isActive}) => isActive? 'font-bold underline bg-red-200' : ''} to='/about'>About</NavLink></li>
                            <li><NavLink className={({isActive}) => isActive? 'font-bold underline bg-red-200' : ''} to='/contact'>Contact</NavLink></li>
                            <li><NavLink className={({isActive}) => isActive? 'font-bold underline bg-red-200' : ''} to='/cart'>
                             <div className='relative'>
                                <ShoppingCart></ShoppingCart> 
                                <p className='absolute -top-2 -right-2 bg-red-500 px-1 rounded-md'>{cart.length}</p>
                             </div>
                             </NavLink></li>
                        </ul>
                    </div>
                    <div className="navbar-end">
                        <ThemeToggle></ThemeToggle>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default Navbar;