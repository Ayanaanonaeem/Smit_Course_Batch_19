
import Blogform from '@/components/BlogForm'
import React from 'react'
import Link from 'next/link'


const Blog =async () => {
    let res=await fetch("http://localhost:3000/api/blogs")
    res=await res.json()
    
  return (
    <div className='container mx-auto my-5 flex flex-col items-center '>
      <div className=' w-1/2 flex justify-between mx-20 my-6'>
        <h1 className='font-bold text-4xl'>Blogs</h1>
        <Link href={"/blogs/addBlog"} className='bg-amber-600 border rounded px-2 py-2'>Add Blog</Link>
      </div>
        {
         res.data.map((val)=>
         <Link href={`/blogs/${val._id}`} className='border p-2 my-1 w-1/2' key={val._id}>
           <h1 className='font-bold text-2xl'>{val.title}</h1>
           
         </Link>
        )
        }
       
    </div>
  )
}

export default Blog