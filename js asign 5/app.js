console.log("Hello world");
console.log("----------chap(14-16)----------");


//ques 3 //
//ans 3 //
console.log("Ans 3");
let names = ["bilal","ismail","huzaifa","abdullah","ali"]
console.log(names);

//ques 4 //
//ans 4 //
console.log("Ans 4");
let num = [5,10,15,20,25]
console.log(num);

//ques 5 //
//ans 5 //
console.log("Ans 5");
let bool = [true,false,true,false,true]
console.log(bool);

//ques 6 //
//ans 6 //
console.log("Ans 6");
let mix = ["ismail",5,true,"imran",55]
console.log(mix);

//ques 7 //
//ans 7 //
console.log("Ans 7");
let edu = ["SSC","HSC","BCS","BS","BCOM","MS","M.PHIL.","PhD"]
console.log(edu);

//ques 8 //
//ans 8 //
console.log("Ans 8");
let students = ["Ismail","Abdullah","Bial"]
let marks = [350,400,450]
let per = [500]
console.log(`Score of ${students[0]} is ${marks[0]}.Percantage: ${(marks[0]/per[0])*100}%`);

console.log(`Score of ${students[1]} is ${marks[1]}. Percantage: ${(marks[1]/per[0])*100}%`);

console.log(`Score of ${students[2]} is ${marks[2]}. Percantage: ${(marks[2]/per[0])*100}%`);

//ques 9 //
//ans 9 //
console.log("Ans 9");
let colors = ["Red","Blue","Black",]
console.log(colors);

console.log("Part a ");
let askUser1 = prompt("enter your color at beginning")
colors.unshift(askUser1);
console.log(colors)

console.log("Part b ");
let  askUser2 = prompt("enter your color at end")
colors.push(askUser2);
console.log(colors)

console.log("Part c ");
colors.unshift("Violet","White")
console.log(colors);

console.log("Part d ");
colors.shift()
console.log(colors);

console.log("Part e ");
colors.pop()
console.log(colors);

console.log("Part f ");
let askUser3 = prompt("Enter index.no")
let askUser4 = prompt("Enter color")
colors[askUser3] = askUser4
console.log(colors);

//ques 10 //
//ans 10 //
console.log("Ans 10");
let marksArr = [400,350,520,190,255]
console.log("Before order -->",marksArr);
marksArr.sort()
console.log("after order -->",marksArr);

//ques 11 //
//ans 11 //
console.log("Ans 11");
let cities = ["Karachi","Lahore","Quetta","Sialkot","Peshawar"]
console.log(cities);

let selectedCities = cities.slice(2,5) 
console.log( "Copy cities--->",selectedCities);

//ques 12 //
//ans 12 //
console.log("Ans 12");
let para = ["This","is","my","car",]
console.log(para);

let para1 = para.join()
console.log("After joinig ---->",'\n',para1);

// //ques 13 //
// //ans 13 //
let fruits = [];

fruits.push("Apple"); 
fruits.push("Banana"); 
fruits.push("Cherry"); 

console.log("Current fruits -->", fruits);

console.log("Removed:", fruits.shift()); 
console.log("Removed:", fruits.shift()); 
console.log("Removed:", fruits.shift());

// //ques 14 //
// //ans 14 //
let fruit = [];

fruit.unshift("Apple");  
fruit.unshift("Banana"); 
fruit.unshift("Cherry"); 

console.log("Current fruits -->", fruit);

console.log("Removed:", fruit.pop()); 
console.log("Removed:", fruit.pop()); 
console.log("Removed:", fruit.pop());

// ques 15 //
// ans 15 // 
let comp = ["Apple","Samsung","Motorola","Nokia","Sony","Haier"]

document.writeln('<h1>Ans 15</h1>')
document.writeln(` <select> 
        <option hidden >Brands</option>
        <option > ${comp[0]}</option>
        <option > ${comp[1]}</option>
        <option > ${comp[2]}</option>
        <option > ${comp[3]}</option>
        <option > ${comp[4]}</option>
        <option > ${comp[5]}</option>
   </select> `)