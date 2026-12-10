"use client"
import React, { useState,useEffect } from 'react'
import { use } from 'react'
import { useRouter } from 'next/navigation'
import { AddBlog, GetSingleBlog, updateBlog } from '@/app/actions/blogs'



const EditForm =  ({id}) => {
   const [singleBlog,setSingleBlog]=useState({
    title:"",
    body:"",
    author:""
   })
 

    const router=useRouter()

    useEffect(() => {
      
      getEditBlog()
    
     
    }, [id])

    const getEditBlog=async()=>{
      let blog=await GetSingleBlog(id)
      console.log(blog,"This is my blog");
      
      if(blog){
        setSingleBlog({...blog})
      }
    }
   
    
  return (
    <div className='mt-10'>
         <form className='flex flex-col gap-4 items-center' action={async()=>{
           const obj={
               ...singleBlog
           }
           console.log(obj);
           
           await updateBlog(id,obj)
           router.push("/blogs")
           
         }}>
           <input
             type="text"
             placeholder="enter Blog title"
             className="w-1/2 p-2 border"
             name="title"
             required
             value={singleBlog.title}
             onChange={(e)=>setSingleBlog({...singleBlog,title:e.target.value})}
   
           />
           <textarea
             type="text"
             placeholder="enter Blog description"
             className="w-1/2 p-2 border"
             name="body"
             required
             value={singleBlog.body}
             onChange={(e)=>setSingleBlog({...singleBlog,body:e.target.value})}
   
           />
           <input
             type="text"
             placeholder="enter Blog author"
             className="w-1/2 p-2 border"
             name="author"
             required
             value={singleBlog.author}
             onChange={(e)=>setSingleBlog({...singleBlog,author:e.target.value})}
   
           />
           <input
             type="submit"
             className="w-1/2 bg-purple-300 p-2 text-white mx-2 rounded-sm"
             value={"Edit Blog"}
           />
         </form>
       </div>
  )
}

export default EditForm