let message1:string = "Hello";
message1 = "bye";
console.log(message1);

let age1:number = 20;
console.log(age1);

let isActive1 : boolean = false;
console.log(isActive1);

let numArray:number[] = [1,2,3];
console.log(numArray);

let data:any = "no data types";
data = 23;
console.log(data);

function add(a:number,b:number) :number{
    return a+b;
}
add(3,4);

let user : {name:string,age:number,location:string} = {name:"Smita",age :29,location:"Gujrat"};
console.log(user);
user.location = "Pune";
console.log(user);
