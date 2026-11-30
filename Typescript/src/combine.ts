// We can combine 2 types together  with using & 

type A={
    name:string
}
type B={
    age:number
}

type AB=A&B // intersection bi kahte hain isse
 

const obj:AB={
    name:"Ayan",
    age:12,


}
console.log(obj);


// We can combine 2 interface together together using extend interface is use for object only
// in interface we don't use equal to 

interface C{
    name:string
}

interface D extends C {
    age:number
}

let newObj:D={
    age:20,
    name:"Ayan",
    
}

console.log(newObj);
