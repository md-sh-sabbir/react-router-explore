// import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PlantCard from '../components/PlantCard';
import Container from '../components/Container';
import { useLoaderData } from 'react-router';

const Home = () => {

    
    // const [plants, setPlants] = useState([])
    
    // useEffect(() => {
        //     fetch('https://openapi.programming-hero.com/api/plants')
        //         .then(res => res.json())
        //         .then(data => setPlants(data?.plants))
        // }, [])
        const { plants } = useLoaderData()
        console.log(plants);
        
        return (
        <Container>
            <div>
                <div className='grid lg:grid-cols-3 justify-items-center gap-8 py-8 px-5 lg:px-20'>
                    {
                        plants.map(plant => <PlantCard key={plant.id} plant={plant}></PlantCard>)
                    }
                </div>
            </div>
        </Container>
    );
};

export default Home;