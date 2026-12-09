import connectDB from "@/app/lib/dbConnect";
import BlogModal from "@/app/lib/modals/BlogModal";

export async function GET() {
  await connectDB();
  const blogs = await BlogModal.find();
  console.log(blogs, "Blogs from mongodb");

  return Response.json({
    data: blogs,
    msg: "Blogs fetched succesfully",
  });
}

export async function POST(request) {
  await connectDB();
  const blog = await request.json()
  const blogAdded=await new BlogModal({...blog})
  await blogAdded.save()
  console.log(blog, "Blogs from mongodb");

  return Response.json({
    data: blogAdded,
    msg: "Blog added  succesfully",
  });
}
