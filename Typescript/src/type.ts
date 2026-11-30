

// Object type

type user = {
  name:string
  role:"Admin" | "user"
}

const obj:user={
    name:"Ayan",
    role:"Admin"
}

// Optional type

type user2 ={
    name:string
    age:number
    city?:string
}

const obj2:user2={
    name:"Ayan",
    age:21,
   
}
console.log(obj2);


// Function type 

type sumfn=(a:number,b:number)=>number

const sum:sumfn=(a,b)=>a+b

