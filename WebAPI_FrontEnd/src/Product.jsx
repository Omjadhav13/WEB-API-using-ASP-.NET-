import React, { useEffect, useState } from 'react';
import axios from 'axios';
function Products(){
    const[products,setProducts]=useState([]);

    useEffect(()=>{
        fetchProducts();
    },[]);

    const fetchProducts=async ()=>{
        try{
            const response =await axios.get('https://localhost:7241/api/Products');
            setProducts(response.data);

        }catch(error){
            console.error('Error',error);
        }
    };
    return (
        <div >
            <h1>Product list</h1>
            <ul>
                {products.map(product => (
    <li key={product.id}>{product.name} - {product.price}</li>
))}
            </ul>
        </div>
    )
}
export default Products
