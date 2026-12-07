import connectDB from "@/app/lib/dbConnect"

export async function GET() {
    await connectDB()
    return Response.json({
        data:[],
        meg:"Db connected succesfully"
    })
}