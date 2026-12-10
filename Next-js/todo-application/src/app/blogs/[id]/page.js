import DeleteButton from "@/components/DeleteButton";
import Link from "next/link";
import React from "react";

const page = async ({ params }) => {
  const { id } = await params;
  let res = await fetch(`http://localhost:3000/api/blogs/${id}`);
  res = await res.json();
 

  return (
    <>
      <h1 className="font-bold text-2xl text-center my-3">Blog Detail Page</h1>
      <div className="container my-5 flex flex-col gap-9 mx-auto">
        <div className="flex justify-end pr-9 gap-2">  
            <Link href={`/blogs/edit/${res._id}`} className="bg-blue-500 rounded-sm text-white px-3 py-2">Edit</Link>
           <DeleteButton id={id}/>
            
             </div>
        <h1 className="text-xl text-purple-700 ">
          Blog Title: <span className="font-semibold text-black">{res.title}</span>{" "}
        </h1>
        <h1 className="text-xl text-purple-700 ">
          Blog Description:{" "}
          <span className="text-black">{res.body}</span>{" "}
        </h1>
        <h1 className="text-xl  text-purple-700">
          Blog Author:{" "}
          <span className="font-semibold text-black underline">
            {res.author}
          </span>{" "}
        </h1>
      </div>
    </>
  );
};

export default page;
