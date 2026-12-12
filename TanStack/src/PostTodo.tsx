// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import axios from "axios";
// import React, { useState } from "react";

// export default function PostTodo() {
//   const [input, setInput] = useState("");

//   const queryClient = useQueryClient();

//   const { mutate, isPending, error, isError } = useMutation({
//     mutationFn: async (title: string) => {
//       const res = axios.post("api/todos", { title }).then((res) => res.data);
//     },

//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["todos"] }); 
//       // access the store and update the store
//     },
//   });

//   if (isPending) return <div>Loading........</div>;
//   if (isError) return <div>Error : {error.message}</div>;

//   return (
//     <div>
//       <input
//         type="text"
//         placeholder="Add input value"
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//       />
//       <button onClick={() => mutate(input)}>Add Todo </button>
//     </div>
//   );
// }
