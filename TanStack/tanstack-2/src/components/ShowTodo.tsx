import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { Link } from 'react-router'


export const ShowTodo = () => {
    // refetch user for refetch the data if you don't get the data 
    const {data : todos ,isPending ,error, isError , refetch} = useQuery({
        queryKey : ["todos"], // key name can be anything uniquely identify 
        queryFn :  () =>  axios.get("/api/todos").then(res => res.data),

        staleTime : 10_000

    })

    if(isPending) return <p>Loading....</p>
    if(isError) return <p> Error : {error.message}</p>
  return (
    <div>
        {todos.map((todo : {id : number , title : string}) => (
            <div key={todo.id}>
                <h2>{todo.title}</h2>
                <Link to={`/todos/${todo.id}`}> {todo.id}</Link>
            </div>

        ))}
        <button onClick={() => refetch()}>Refetch</button>
    </div>
  )
}
