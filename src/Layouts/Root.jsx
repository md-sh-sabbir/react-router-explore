import React, { useState } from 'react';
import { Outlet, useNavigation } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import { CartContext } from '../providers/CartContext';


const Root = () => {

    const [cart, setCart] = useState([])

    const navigation = useNavigation()
    // console.log(navigation.state);

    return (
        <CartContext.Provider value={{cart, setCart}}>
            <header>
                <Navbar></Navbar>
            </header>
            {navigation?.state === 'loading' ? (<LoadingSpinner></LoadingSpinner>)
                : (<main className='min-h-[calc(100vh-301px)]'>
                    <Outlet></Outlet>
                </main>)}
            <footer>
                <Footer></Footer>
            </footer>
        </CartContext.Provider>
    );
};

export default Root;