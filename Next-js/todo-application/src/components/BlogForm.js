"use client"

import { useRouter } from 'next/navigation'
import { AddBlog } from '@/app/actions/blogs'


const Blogform = () => {
    const router=useRouter()
  return (
    <div >
      <form className='flex flex-col gap-4 items-center' action={async (formData)=>{
        const obj={
            title:formData.get("title"),
            author:formData.get("author"),
            body:formData.get("body"),
        }
        await AddBlog(obj)
        router.push("/blogs")
        
      }}>
        <input
          type="text"
          placeholder="enter Blog title"
          className="w-1/2 p-2 border"
          name="title"
          required

        />
        <textarea
          type="text"
          placeholder="enter Blog description"
          className="w-1/2 p-2 border"
          name="body"
          required

        />
        <input
          type="text"
          placeholder="enter Blog author"
          className="w-1/2 p-2 border"
          name="author"
          required

        />
        <input
          type="submit"
          className="w-1/2 bg-purple-300 p-2 text-white mx-2 rounded-sm"
          value={"Add Blog"}
        />
      </form>
    </div>
  )
}

export default Blogform