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
export async function UpdateTodo(obj) {
  try {
    await fetch("http://localhost:3000/api/todos", {
      method: "PUT",
      body: JSON.stringify(obj),
    });
    revalidatePath("/todos");
  } catch (error) {
    console.log(error);
  }
}
export async function DeleteTodo(obj) {
  try {
    await fetch("http://localhost:3000/api/todos", {
      method: "DELETE",
      body: JSON.stringify({ id: obj.id }),
    });
    revalidatePath("/todos");
  } catch (error) {
    console.log(error);
  }
}
