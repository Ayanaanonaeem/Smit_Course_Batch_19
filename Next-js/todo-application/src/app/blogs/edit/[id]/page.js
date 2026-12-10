import EditForm from '@/components/EditForm'



const page = async ({params}) => {
   const {id}=await params
  return (
    <div><EditForm id={id}/></div>
  )
}

export default page