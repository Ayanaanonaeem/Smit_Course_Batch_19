import React from "react";

const page = async ({ params }) => {
  const { id } = await params;
  let res = await fetch(`http://localhost:3000/api/blogs/${id}`);
  res = await res.json();
  console.log(res);

  return (
    <>
      <h1 className="font-bold text-2xl text-center my-3">Blog Detail Page</h1>
      <div className="container my-5 flex flex-col gap-9 mx-3">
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
            {res.title}
          </span>{" "}
        </h1>
      </div>
    </>
  );
};

export default page;
