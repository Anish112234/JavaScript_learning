// function student(name){//-> parameter pass
//     console.log("Welcome to code world",name);
// }
// student("Anish");//argument 

// //function -->2  number ,sum

// function sum(a,b){
//     sum= a+b;
//     return sum;
// }
// let val=sum(3,4);
// console.log("The sum of 2 numbers is:",val);

// //Arrow function
// const arrowMul = (a,b)=>{
//     //console.log("The multiplication of Two number is",a*b);
//   return a*b;
// }
// let num=arrowMul(2,5);
// console.log("The mul of two number is",num);

 
// function Vowel(str){
//       let count = 0;
//       for(char of str){
//         if(char === "a"||
//         char === "e"||
//             char === "i"||
//           char === "o"||
//             char === "u"
//         ){
//             count++
//         }

//       }
//         return count;
// }
// Vowel("Hello");
// Vowel("name");

//Arrow functiom=>
//   const countVow = (str) =>{
//              let count = 0;
//       for(char of str){
//         if(char === "a"||
//         char === "e"||
//             char === "i"||
//           char === "o"||
//             char === "u"
//         ){
//             count++
//         }

//       }
//         return count;
// }

//forEach Loop in array
// let arr=["nepal","india","china","bhutan"];

// arr.forEach((val,idx,arr) => {
//   console.log(val.toUpperCase(),idx,arr);
// })
 
//pratice print each number square using array and forEach loop
// let nums=[1,2,3,4,8,7,6];
// let calcSquare = (num)=>{
//       console.log(num*num);
// };
//  nums.forEach(calcSquare);
     

//Some more Array method
//Map method
 
// let nums=[1,3,4,5,6];
    
// let newArray = nums.map((val) => {
// return val*val;
// });
//  console.log(newArray);

//Filter method

// let arr=[1,2,3,4,5,6];
// let evenArray = arr.filter((val) =>{
//     return val % 2 ===0;
// });
// console.log(evenArray); 

//reduce method
  //  let arr = [1,2,3,4];

  //  const output = arr.reduce((prev,curr)=>{
  //       return prev > curr ?prev:curr;//To find the largest number
  //  });
  //             console.log(output);

  //pratice
  //print 90+ marks of student using filter
  // let marks=[45,55,66,88,98,34,94];
  // let result = marks.filter((num)=>{
  //      return num > 90;
  // })
  // console.log(result);

  //another pratices
  let n=prompt("enter a number")

  let arr = [];

  for(let i = 1; i <= n; i++){
    arr[i - 1] = i; 
  }
 console.log(arr)

  let sum = arr.reduce((prev,curr)=>{
    return prev+curr;
  });
   console.log("sum of n number",sum);

   let factorial =arr.reduce((prev,curr)=>{
    return prev*curr;
   })
   console.log("factorial of n number",factorial)
       
