// //pratice 
// let h2 = document.querySelector("h2")
//   console.dir(h2.innerText);

//  h2.innerText =  h2.innerText + "  Form Apna College Students"

//another pratices
// let divs = document.querySelectorAll(".box");
// let idx = 1;
// for(div of divs){
//     div.innerText = `New Unique Value${idx}`
//    idx++
// }

    //Attribute properties in DOM
// let div =document.querySelector("div")
// console.log(div)

// let id= div.getAttribute("id")
// console.log(id)

// let name = div.getAttribute("name")
// console.log(name)

// let para = document.querySelector("p")
// console.log(para.getAttribute("class"));


// let para = document.querySelector("p")
// console.log(para.setAttribute("class","new class"));

let div = document.querySelector("div");
 div.style.backgroundColor="yellow"
  div.style.fontSize="30px"
 

 // div.innerText="Hello!";
   div.style.textAlign="center";

   //Insert emements
  let newBtn = document.createElement("button")
  newBtn.innerText = "click me"
   console.log(newBtn)
   
   //append
   div.append(newBtn)//add in the last
   //prepend
   div.prepend(newBtn)//add in the first
   //before
   div.before(newBtn)//before the div
   //after
   div.after(newBtn)//after the div

   let newHeading = document.createElement("h1")
   newHeading.innerText = "New Heading ";

    document.querySelector("body").prepend(newHeading)

    //Delete element
    let para = document.querySelector("p")
    para.remove(para)//for remove element

    //pratices
    let btn = document.querySelector("body")
    let createBtn = document.createElement("button")
    createBtn.innerText="pratice"
    // console.log(createBtn)
    btn.before(createBtn)
    createBtn.style.backgroundColor="red";
    createBtn.style.color="white";


    //another pratices
    let newPara =document.querySelector("p")
    newPara.classList.add("newwPara")//add rew class without affect old class 
   
    



   