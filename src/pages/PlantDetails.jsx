import { useContext, useState } from "react";
import { useLoaderData, useLocation, useSearchParams } from "react-router";
import { CartContext } from "../providers/CartContext";


const PlantDetails = () => {

    const {cart, setCart} = useContext(CartContext)

    // const [cart, setCart] = useState([])

    // const {id} = useParams()
    // console.log(id);

    // const [plant, setPlant] = useState({})

    // useEffect(() => {
    // fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    //     .then(res => res.json())
    //     .then(data => setPlant(data?.plants))

    //     axios(`https://openapi.programming-hero.com/api/plant/${id}`)
    //             .then(data => setPlant(data.data.plants))
    // }, [id])

    const location = useLocation()
    console.log(location);

    // const { data } = useLoaderData()
    // console.log(data);

    const { name, description, category, price, image } = location?.state || {}

    return (
        <div className="py-8">
            {/* <div className="max-w-3xl mx-auto">Cart : {cart.length} </div> */}

            <div className="card bg-base-100 max-w-3xl mx-auto shadow-sm">
                <figure className='h-80'>
                    <img
                        src={image}
                        alt="Shoes" className='w-full object-cover' />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{name}</h2>
                    <p>Description : {description}</p>
                    <p>Category : {category}</p>
                    <p>Price : ${price}</p>
                    <div className="card-actions justify-end">
                        <button onClick={() => setCart(prev => [...prev, location?.state])} className="btn btn-primary">Add To Cart</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlantDetails;