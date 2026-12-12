// import { useQuery } from '@tanstack/react-query'

// import useTodo from './hooks/useTodo';
// import { Link } from 'react-router';

// export default function ShowTodos() {
//   // get data ->> useQuery
//   // for post , put,  delete --> useMutation 

//   const { data : todos, isPending , error , isError, refetch}  = useTodo();

//   if(isPending) return <div>Loading........</div>
//   if(isError) return <div>Error : {error?.message}</div>

  
//   return (
//     <div>
//       {todos.map((todo : {id : number , title: string}) => (
//         <div key={todo.id}>
//           <h2>{todo.title}</h2>
//           <Link to={`/todos/${todo.id}`}>{todo.id}</Link>
//         </div>
//       ))}
//       <button onClick={() => refetch()}> Refetch </button>
//     </div>
//   )
// }
