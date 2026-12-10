"use server";


import { revalidatePath } from "next/cache";

export async function AddBlog(obj) {
  try {
    await fetch("http://localhost:3000/api/blogs", {
      method: "POST",
      body: JSON.stringify(obj),
    });
    revalidatePath("/blogs");
   
  } catch (error) {
    console.log(error);
  }
}
// export async function UpdateTodo(obj) {
//   try {
//     await fetch("http://localhost:3000/api/todos", {
//       method: "PUT",
//       body: JSON.stringify(obj),
//     });
//     revalidatePath("/todos");
//   } catch (error) {
//     console.log(error);
//   }
// }
export async function DeleteBlog(id) {
  try {
    await fetch(`http://localhost:3000/api/blogs/${id}`, {
      method: "DELETE",
    });
    revalidatePath("/blogs");
  } catch (error) {
    console.log(error);
  }
}
export async function GetSingleBlog(id) {
  try {
    let res=await fetch(`http://localhost:3000/api/blogs/${id}`)
    res=await res.json()
    return res

   
  } catch (error) {
    console.log(error);
  }
}
export async function updateBlog(id,obj) {
   try {
      await fetch(`http://localhost:3000/api/blogs/${id}`,{
      method:"PUT",
      body:JSON.stringify(obj)

    })
    
    revalidatePath("/blogs")

   
  } catch (error) {
    console.log(error);
  }
}

