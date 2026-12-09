"use client"
import { DeleteBlog } from '@/app/actions/blogs'
import { useRouter } from 'next/navigation'
import React from 'react'


const DeleteButton = ({id}) => {
    const router=useRouter()
  return (
    <button onClick={async()=>{
        await DeleteBlog(id)
        router.push("/blogs")
    }} className="bg-red-500 rounded-sm text-white px-2 py-2">Delete</button>
  )
}

export default DeleteButton