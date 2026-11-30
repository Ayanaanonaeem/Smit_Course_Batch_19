// Type Interference 

// Jb ts apne ap smjh jata hai kia type hai to use hum tum interfernce kehte hain

// Example
let a=24
a=64

// yhn khud smjha ke type kia hogi to ye interference hain 





// Type Annotations


//Jb type hum khud btate hain to woh type annotations hoti hai 

// Example
let b:number;
b=24;





// Type Aliases

type password=number | string
let pass:password
pass="!23456"


type response="Pending" | "Success" | "Error"
let apiRespone:response;
apiRespone="Error"