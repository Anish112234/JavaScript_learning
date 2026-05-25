//First day
/*const product = {
   name:"Parker jotter standard CT Ball Pen(Black)",
   ratting : 4,
   price : 230,
   offer:5,
};
console.log(product);
*/

/*const profile = {
    name:"Anish Lamichhane",
    isFollow:true,
    post:123,
    followers:3232,
    following:3,
   bio:"Pratices",
};
console.log(typeof profile["post"]);
*/


//💻Second DAy
console.log("Hello world!");
let mark=60;

if(mark>60){
   console.log("A");
}else if(mark<=60&&mark>40){
   console.log("B+");
}else{
   console.log("Fail");
}
//Ternary operator
let age = 8;
let result = age>= 18 ? "Adult":"minor";
 console.log(result);
//multiple of 5
//if num % gives zero those can multiple of num
/* let num=prompt("Enter a num");
 if(num %5 == 0){
      alert("multiple of 5");
 }else{
   alert("can't")
 }
 console.log(num);
*/
 let num=prompt("Enter a number(0-100)");
 let grade;
 if(num>=90&& num<= 100){
      grade = "A";
 }else if( num >=70&& num<=89){
      grade = "B";
 }
 else if( num >=60&& num<=69){
      grade = "C";
 }
 else if( num >=50&& num<=59){
        grade = "D";
 }else{
    grade = "Fail"
 }

 console.log("According To your number your grade is",grade)