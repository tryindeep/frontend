'use client'

import React, { useEffect, useState } from 'react'


interface Product {
  id : number ,
  title : string,
  price : number,
  category: string
}

export default function UseEffectExample() {

  const [isLoading , setIsLoading] = useState(false);
  const [data , setData] = useState<Product[]>([]);

  async function fetchListOfProducts (){

    try {
      setIsLoading(true);
      const response = await fetch('https://dummyjson.com/products').then(res => res.json());
      if(response){
        setIsLoading(false);
        setData(response.products);
      }
    } catch (error) {
        console.log(error);
    }finally{
      setIsLoading(false);
    }
  }
  
  useEffect(() => {
      fetchListOfProducts();
  },[])

  if(isLoading) return <h1> Loading..... </h1>
  return (
    <div>
         {
            data.map((product) => (
                <div className="border-2 " key={product.id}>
                    <h3>{product.title}</h3>
                    <p>{product.price}</p>
                    <p>{product.category}</p>
                </div>
            ))
        }
    </div>
  )
}
