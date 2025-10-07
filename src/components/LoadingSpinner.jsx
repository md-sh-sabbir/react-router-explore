import React from 'react';
import { PacmanLoader } from 'react-spinners';

const LoadingSpinner = () => {
    return (
        <div className='flex justify-center items-center min-h-svh'>
           <PacmanLoader color='purple'></PacmanLoader> 
        </div>
    );
};

export default LoadingSpinner;