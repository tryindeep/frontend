// import { useQuery } from "@tanstack/react-query";
// import axios from "axios";


// export default function useTodo() {
//     const { data : todos, isPending , error , isError, refetch} = useQuery({
//         queryKey : ["todos"],
//         queryFn: () => axios.get("/api/todos").then(res => res.data), //always  needs a promise 
    
//         staleTime : 10_000
//       });
      
//       return { data : todos, isPending , error , isError, refetch}
// }
