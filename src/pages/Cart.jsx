import React, { use } from 'react';
import { CartContext } from '../providers/CartContext';

const Cart = () => {

    const {cart} = use(CartContext)

    return (
        <div>
           {
            cart.map(plant => <p key={plant.id}>{plant.name}</p>)
           }
        </div>
    );
};

export default Cart;