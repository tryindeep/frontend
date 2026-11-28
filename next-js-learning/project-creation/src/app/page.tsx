import Image from "next/image";

// server component by default
// fetch data inside a server 
// access to backend resources directly 
// keep sensitive information in server side not to be expose client side




export default function Home() {


  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1> This is our home page on root route </h1>
    </div>
  );
}
