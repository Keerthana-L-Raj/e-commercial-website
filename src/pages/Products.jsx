import React, { useEffect, useState } from 'react'
import Card from '../components/Card'

function Products() {
    //1. Define Base URL
    const baseUrl = 'https://dummyjson.com/products'

    //4. Create a state for holding array data
    const[products, setProducts] = useState([])

    //2. Define function for API Fetching
    const fetchData = async()=>{
        const response = await fetch(baseUrl)
        console.log(response);
        const res = await response.json()
        console.log(res.products);
        setProducts(res.products);
    }

    //3. Create UseEffect
    useEffect(()=>{fetchData()}, [])

  return (
    <div>
      <Card products={products} />
    </div>
  )
}

export default Products