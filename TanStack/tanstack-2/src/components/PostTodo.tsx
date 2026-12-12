import { useMutation, useQueryClient,  } from '@tanstack/react-query'
import axios from 'axios';
import React, { useState } from 'react'

export const PostTodo = () => {

    // to access the QueryClient import the hook 
    const queryClient = useQueryClient()

    const[input, setInput] = useState("")
    const {mutate, isPending , isError, error} = useMutation({
        mutationFn : (title : string) => axios.post("/api/todos",{title}).then(res => res.data),


        onSuccess: () => {
            queryClient.invalidateQueries({queryKey : ["todos"]})
        }
    });

    if(isPending) return <div>Updating.. </div>
    if(isError) return <p> Error : {error.message}</p>
  return (
    <div>
        <input type="text" placeholder='add todo' value={input} onChange={(e) => setInput(e.target.value)}/>
        <button onClick={() =>  mutate(input)}>Update todo </button>

    </div>
  )
}
