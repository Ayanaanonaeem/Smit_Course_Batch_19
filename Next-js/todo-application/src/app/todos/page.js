// import React from "react";
// import TodoForm from "@/components/TodoForm";
// import TodoItem from "@/components/TodoItem";

// const Todos = async () => {
//   let data = await fetch("http://localhost:3000/api/todos", {
//     cache: "no-cache"
//   });

//   data = await data.json();

//   return (
//     <div className="min-h-screen bg-gray-50 py-10 px-4">
//       <div className="max-w-3xl mx-auto">

//         <div className="text-center mb-8">
//           <p className="text-purple-600 font-semibold text-sm uppercase tracking-widest">
//             Stay Productive
//           </p>

//           <h1 className="text-4xl font-bold text-gray-900 mt-2">
//             My Todos
//           </h1>

//           <p className="text-gray-500 mt-2">
//             Organize your day. One task at a time.
//           </p>
//         </div>

//         <TodoForm />

//       </div>
//     </div>
//   );
// };

// export default Todos;

import Link from "next/link";
import React from "react";
import TodoForm from "@/components/TodoForm";

const Todos = async () => {
  let data = await fetch("http://localhost:3000/api/todos",{
    cache:"no-store"
  });
  data = await data.json();

  return (
    <div className="flex flex-col items-center justify-center gap-2 h-[600px] w-full">
      <TodoForm/>
      {data.data.map((val) => (
        <Link
          className="border w-[400px] h-[50px] flex bg-pink-300 items-center justify-center "
          href={`/todos/${val.id}`}
          key={val.id}
        >
          {val.todo}
        </Link>
      ))}
    </div>
  );
};

export default Todos;
