import BlogModal from "@/app/lib/modals/BlogModal"

export async function GET(request, { params }) {

    const { id } = await params
    const blog=await BlogModal.findById(id)
    

    return Response.json(blog)
}
