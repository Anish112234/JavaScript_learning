console.dir(window.document);
console.log(document.body)
document.body.style.background="red";
//Dom mannipulation
//1.Selecting with id
// let heading =document.getElementById("heading");//h1
// console.dir(heading)

//2.selecting with class
// let headings= document.getElementsByClassName("myclass")
// console.dir(headings);
// console.log(headings);

//3.selecting with tag
//  let pars = document.getElementsByTagName("p");
//  console.dir(pars)
//  console.log(pars)

//Query selector
let elements = document.querySelector("p")
console.dir(elements)

let All = document.querySelectorAll(".myclass")
console.dir(All)