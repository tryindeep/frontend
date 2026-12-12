import { useQuery } from '@tanstack/react-query'
import axios from 'axios';
import React from 'react'
import { useNavigate, useParams } from 'react-router';

export const ShowSingleTodo = () => {
    const navigate = useNavigate();
     
    // to access the params component we use hook
    const {id} = useParams();
    const { data : todo , isPending , error , isError} = useQuery({
        queryKey : ["singleTodo",id], 
        // when you are in single page you are toggle between different key 
        // so useQuery does not get to add [id] would be the solution on query key
        queryFn :  () =>  axios.get(`/api/todos/${id}`).then(res => res.data),



        // if you want to cache it so use stateTime
        staleTime : Infinity
    });

    if(isPending) return <div>Updating.. </div>
    if(isError) return <p> Error : {error.message}</p>
  return (
    <div>
        <h1>
            {todo?.title}
            
        </h1>
        <button onClick={() => navigate(`/todos/1`)}> 1</button>
        <button onClick={() => navigate(`/todos/2`)}> 2</button>
        <button onClick={() => navigate(`/todos/3`)}> 3</button>
        

    </div>
  )
}
