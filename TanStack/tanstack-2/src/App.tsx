import { BrowserRouter, Route, Routes } from "react-router";
import { APITester } from "./APITester";
import { PostTodo } from "./components/PostTodo";
import { ShowTodo } from "./components/ShowTodo";
import "./index.css";
import { ShowSingleTodo } from "./components/ShowSingleTodo";



export function TodosApp () {
  return (
    <div>
    <ShowTodo/>
    <PostTodo/>
  </div>
  )
 
}

export function App() {
  return (
   <>
    <BrowserRouter>
      <Routes>
        <Route path="/todos" element={<TodosApp/>}/>
        <Route path="/todos/:id" element={<ShowSingleTodo/>}/>
      </Routes>
    </BrowserRouter>
   </>
  );
}

export default App;
