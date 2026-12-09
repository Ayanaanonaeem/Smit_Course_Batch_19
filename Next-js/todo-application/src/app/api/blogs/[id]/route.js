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
