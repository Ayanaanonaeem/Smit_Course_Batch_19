// Type Number 

let age:number;
age=23
console.log(age);


// Type string

let name:string="Ayan"
console.log(name);


// Type Boolean

let isOnline:boolean;
isOnline=true


// Type Array 

const arr:Array<number>=[1,2,3,4,5,6]
console.log(arr);


// type Tuple 

let tuple:[number,string];

tuple=[12,"Ayan"]
console.log(tuple);


// Type Enum

const role = {
    admin: "admin",
    user: "user"
} as const;

let meow=role.admin
console.log(meow);


// Any type 
// By default type any hi hoti hai

let firstName:any;
firstName="Ayan"
console.log(firstName);

// Void Function ke liye hota hai jb kuch return na horaha ho function se to void likhte hain 

function sum(a:number,b:number):void {
   console.log("hello");
   
    
}

var mysum=sum(12,12)
console.log(mysum);


