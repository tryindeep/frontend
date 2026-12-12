import { serve } from "bun";
import index from "./index.html";


const todos =[
  {id : 1 , title : "Buy Laptop"},
  {id : 2 , title : "Buy groceries"},
  {id : 3 , title : "Buy Computer"},
  {id : 4 , title : "Buy phone"},
]

const server = serve({
  routes: {
    // Serve index.html for all unmatched routes.
    "/*": index,

    "/api/todos": {
      GET() {
        return Response.json(todos)
      },

      async POST(req) {
        const {title} = await req.json();
        const newTodo = {id : todos.length+1 , title}
        todos.push(newTodo);
        return Response.json(newTodo,{status : 201})
      },


      PUT() {
        return Response.json({
          message: "Hello, world!",
          method: "PUT",
        });
      },
    },

    "/api/hello/:name": (req) => {
      const name = req.params.name;
      return Response.json({
        message: `Hello, ${name}!`,
      });
    },

    "/api/todos/:id" : {
      GET (req) {
        const {id} = req.params;
        const todo = todos.find(todo => todo.id === parseInt(id));
        return Response.json(todo);
      }
    },
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
