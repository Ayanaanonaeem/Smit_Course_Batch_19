// Generic Type

function hello <T>(a:T,b:T):T{
    return a
}

hello(12,12) // tHis is interference

function Bye<T>(a:T,b:T):T{
    return a
}

Bye<number>(12,12) // this is annotation


// Generic type in Object

interface user<T>{
    name:string,
    age:T
}

const obj:user<number>={
    name:"Ayan",
    age:12
    
}