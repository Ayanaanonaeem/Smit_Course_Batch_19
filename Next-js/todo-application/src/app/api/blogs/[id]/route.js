import BlogModal from "@/app/lib/modals/BlogModal"

export async function GET(request, { params }) {

    const { id } = await params
    const blog=await BlogModal.findById(id)
    

    return Response.json(blog)
}
export async function DELETE(request, { params }) {

    const { id } = await params
    const blog=await BlogModal.deleteOne({_id:id})
    

    return Response.json({
        msg:"blog deleted successfully"
    })
}

export async function PUT(request,{params}) {
   const {id}=await params
  const editedBlog = await request.json()
  console.log(editedBlog,"edited blog");
  
  const updated=await BlogModal.updateOne(
    {
    _id : id
  },{
    ...editedBlog,
  }
)
  console.log(editedBlog, "Blogs from mongodb");

  return Response.json({
    data: updated,
    msg: "Blog Updated  succesfully",
  });
}
