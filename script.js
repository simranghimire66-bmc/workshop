
 console.log("im simran")
 let a=5;
 let b=6;
 let c=a+b;
 console.log(c)
 let name= " My name is simran"
console. log(name)


function sayHello(){
let name="Simran Ghimire"
let random=Math.floor(Math.random()*100)
console.log("hi"+name)
console.log(random)
}
function Fun(){
    let color=['red','blue','green','pink'];
        let random=Math.floor(Math.random()*4);
        document.body.style.backgroundColor=color[random];
        console.log(color[random])

    // let name=prompt("Enter your name")
    // console.log("hello"+name)
   
}
function sendform(){
    event.preventDefault();
    let name=document.getElementById("name").value;
    console.log(name)
    let email=document.getElementById("email").value;
    console.log(email)
    let password=document.getElementById("password").value;
    console.log(password)
    let age=document.getElementById("age").value;
    console.log(age)
    let number=document.getElementById("number".value);
    console.log(number)
}
function colorchange(){
    

}