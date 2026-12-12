// import { useQuery } from '@tanstack/react-query'
// import React from 'react'
// import { useNavigate, useParams } from 'react-router'

// export const ShowSingleTodo = () => {
//     const navigate = useNavigate()
//     const {id} = useParams();
//     const {data: todo , isPending , error , isError} = useQuery({
//         queryKey : ["singleTodo",id],
//         queryFn : async () => {
//             const res = await fetch(`/api/todos/${id}`)
//             if(!res.ok){
//                 throw new Error("Failed To fetch todo")
//             }
//             return res.json();
//         },
//         staleTime : Infinity
//     })
//     if (isPending) return <div>Loading........</div>;
//     if (isError) return <div>Error : {error.message}</div>;


//   return (
//     <div>
//         <h1>{todo.title}</h1>
//         <button onClick={() => navigate("/todos/1")}>1</button>
//         <button onClick={() => navigate("/todos/2")}>2</button>
//         <button onClick={() => navigate("/todos/3")}>3</button>
//     </div>
//   )
// }
