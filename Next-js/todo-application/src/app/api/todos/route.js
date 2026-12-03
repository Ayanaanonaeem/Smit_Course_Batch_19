import Todos from "@/app/todos/page"

const todos=[
{
  id:1,
  todo:"Task 1",
  isCompleted:false
},
{
  id:2,
  todo:"Task 2",
  isCompleted:false
},
{
  id:3,
  todo:"Task 3",
  isCompleted:false
},
{
  id:4,
  todo:"Task 3",
  isCompleted:false
},

]

// export async function GET(request) {
//     return Response.json({
//        data:todos,
//        message:"Todo fetched sucessfully"
//     })
// }
// export async function POST(request) {
// const data= await request.json()
//  const obj={
//     ...data,
//     isCompleted:false,
//     id:todos.length+1
//  }
// todos.push(obj)

//     return Response.json({
//        data:todos,
//        message:"Todo added sucessfully"
//     })
// }
// export async function PUT(request) {
// const data= await request.json()
//  const findIdx=todos.findIndex((val)=>val.id==data.id)
//  todos[findIdx]=data


//     return Response.json({
//        data:todos,
//        message:"Todo updated sucessfully"
//     })
// }
// export async function DELETE(request) {
// const data= await request.json()
//  const findIdx=todos.findIndex((val)=>val.id==data.id)
//  todos.splice(findIdx,1)


//     return Response.json({
//        data:todos,
//        message:"Todo Deleted sucessfully"
//     })
// }



export async function GET(request) {
   return Response.json({
      data:todos,
      message:"Todos Get succesfully"
   })

}
export async function POST(request) {
   const data=await request.json()
   const obj={
      ...data,
      isCompleted:false,
      id:todos.length+1
   }
   todos.push(obj)
   return Response.json({
      data:todos,
      message:"Todo Added succesfully"
   })

}
export async function PUT(request) {
   const data=await request.json()
   
   
   
   const todoIndex=todos.findIndex((val)=>val.id===data.id)
   
   todos[todoIndex]=data
   
   return Response.json({
      data:todos,
      message:"Todo Updated succesfully"
   })

}
export async function DELETE(request) {
   const data=await request.json()
   
   const todoIndex=todos.findIndex((val)=>val.id===data.id)
   
   todos.splice(todoIndex,1)
   
   return Response.json({
      data:todos,
      message:"Todo Deleted succesfully"
   })

}