// Number
// String
// Boolean
// null
// undefined
// Symbol
// Array[]
// Object{}




console.log("Hello World");






var a=10;

console.log(a);


a=20;

console.log(a);



function greet(){
    console.log("Good Morning");

    var a=10;
}

greet();






const head=document.getElementById('mainid').innerHTML = "Adith";






console.log(head)




const btn= document.getElementById("btn1")

btn.addEventListener('click', function handleClick(event){
    event.preventDefault();
    const name1= document.getElementById('name').value;
    const email= document.getElementById('email').value;
    const pass= document.getElementById('pass').value;

        console.log("Button clicked");
    console.log(name1,email,pass)
})

btn.addEventListener('click',function handleClick(e){})