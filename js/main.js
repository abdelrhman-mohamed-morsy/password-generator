// function dallia(num='gust'){
//     console.log(`halo ${num}`);
// }
// dallia('ali');


// function num(num1,num2){
//     console.log(num1+num2)
//     console.log(num1-num2)

// }
// num(10,20)

// function num(num1,num2){
//     return num1+num2 ;
// }
// let result=num (30,20);
// console.log(result);

// function num(...nums){
//     let result=0;
//     for(let i=0;i<nums.length;i++){
//         result+=nums[i]
//     }
//     return result;
// }
// console.log(num(10,20,30,40,50));

// let nums=['ali','dalia','omar','osama'];
// for(let i=0;i,nums.length;i++){
//     if(nums[i].length==5){
//         console.log(nums[i]);
//     }
// }










// // task


// let grades = [45, 67, 89, 32, 50, 76, 100, 12, 59];


// function getAverage(grades) {
//     let sum = 0;


//     for (let i = 0; i < grades.length; i++) {
//         sum += grades[i];
//     }

//     let average = sum / grades.length;

//     if (average >= 50) {
//         console.log(`Average is ${average.toFixed(2)}  Passing`);
//     } else {
//         console.log(`Average is ${average.toFixed(2)}  Failing `);
//     }

//     return average;
// }

// function filterPassed(grades) {
//     return grades.filter(grade => grade >= 50);
// }


// function doubleGrades(grades) {
//     return grades.map(grade => {
//         let newGrade = grade + 10;
//         return newGrade > 100 ? 100 : newGrade;
//     });
// }

// console.log("Original Grades:", grades);

// let avg = getAverage(grades);

// let passed = filterPassed(grades);
// console.log("Passed Grades:", passed);

// let boosted = doubleGrades(grades);
// console.log("Boosted Grades (+10, max 100):", boosted);

// Element.onlod
// let div=document.createElement('div');
// let h1=document.createElement('h1');
// h1.innerHTML = 'titel' ;
// div.appendChild(h1);
// let a=document.createElement('a');
// let p=document.createElement('p');
// a.innerHTML='google';
// p=innerHTML='test';
// div.append(p,a);

// let div=document.createElement('div');
// let h1=document.createElement('h1');
// h1.innerHTML = 'title' ;
// let p=document.createElement('p');
// p.innerHTML='this is my p number ${i}';
// div.append(h1,p);
// document.body.appendChild(div);



// for(let i=1;i<=100;i++){
//     let div=document.createElement('div');
//     let h1=document.createElement('h1');
//     h1.innerHTML = 'title' ;
//     let p=document.createElement('p');
//     p.innerHTML=`this is my p number ${i}`;
//     div.append(h1,p);
//     document.body.appendChild(div);
//     div.style.cssText='width:300px; height:150px; background-color:#eee; margin:10px; padding:10px; display:inline-block; vertical-align:top;'
// }

// let div = document.createElement('div');
// let h1 = document.createElement('h1');
// h1.innerHTML = 'DOM MANIPULATION TASK';
// let p = document.createElement('p');
// p.style.cssText = 'background-color:green; font-size:60px; border:4px solid blue; padding:10px;';
// p.innerHTML = 'Updated Box 1';
// let p2 = document.createElement('p');
// p2.innerHTML = 'Updated Box 2';
// p2.style.cssText = 'background-color:cyan; font-size:60px; border:4px solid blue; padding:10px;';
// let p3 = document.createElement('p');
// p3.innerHTML = 'Updated Box 3';
// p3.style.cssText = 'background-color:cyan; font-size:60px; border:4px solid blue; padding:10px;';
// let li1 = document.createElement('li');
// li1.innerHTML = 'Item 1';
// li1.style.cssText = ' font-size:50px; ';
// let li2 = document.createElement('li');
// li2.innerHTML = 'Item 2';
// li2.style.cssText = ' font-size:50px; ';
// let ul = document.createElement('ul');
// ul.append(li1, li2);
// div.append(h1, p, p2, p3, ul);
// document.body.appendChild(div);



// let nume=['omar','ali','dalia','mona','sara'];

// nume.forEach( function(element) {
//     console.log(`hallo ${element} 100`);
    
// })

// let num=[10,20,30,40,50];
// // let newArray=num.map(element => {
// //     return element+10;
// // })
// // console.log(newArray);
// let filtered=num.filter(element => {
//     return element>20? element:element+20;
// })
// console.log(filtered);
    

// let button=document.createElement('button');
// button.innerHTML='click me';
// button.style.cssText='padding:10px 20px; font-size:20px; cursor:pointer; background-color:green; color:#fff; border:none; border-radius:5px;';
// document.body.appendChild(button);
// button.addEventListener('click',function(){
//     button.style.backgroundColor='red';
// });

// setTimeout(function(){
// console.log('iiiiiiiiiiiiiiii');
// },2000);

// setInterval(function(){
//     console.log('hhhhhhhhhhhhhhhhhh');
// },3000);

// let stop=document.createElement('button');
// stop.innerHTML='stop';
// stop.style.cssText='padding:10px 20px; font-size:20px; cursor:pointer; background-color:green; color:#fff; border:none; border-radius:5px; margin-left:10px;';
// document.body.appendChild(stop);
// id=setInterval(function(){
//     console.log('welcome to js');
// },1000);

// stop.addEventListener('click',function(){
//     clearTimeout(id);
// });

// let input=document.getElementById('test');
// let btn=document.querySelector('button');
// btn.onclick=function(){
    
//     value=input.value;
//     navigator.clipboard.writeText(value);
//     // alert('text copied');
// }



// fetch('https://dummyjson.com/products')
// // let myPromise=new Promise(function(resolve,reject){
// // let sucssed=true;
// // if(sucssed){
// // resolve(true);
// // }else{
// //     reject(false);
// // }
// // });

// // myPromise
// .then(function(response){
// console.log(response);
// }).catch(function(){
//     console.log('failed');
// }).finally(function(){
// console.log('done');
// })

// async function fetchData(){
//     let response=await fetch('https://dummyjson.com/products');
//     if(response.ok){
//         let data=await response.json();
//         let allProducts = data ['products'];
//         allProducts.forEach(function(element) {
//             console.log(element ['description'] );
//         });
//     }
// }
// fetchData();




//     async function fetchData(){
//     let response = await fetch('https://dummyjson.com/products');
//     if(response.ok){
//         let data = await response.json();
//         let Products = data['products'];
//         showData(Products);
//     }
// }

// function showData(products){
//     products.forEach(product => {
//         let h1 = document.createElement('h1');
//         h1.innerHTML = product.title;   // ✅ correct way
//         let p = document.createElement('p');
//         p.innerHTML = product.description; // ✅ correct way
//         document.body.append(h1, p);
//     });
// }
// fetchData();
 function generatePassword() {
      const length = document.getElementById("length").value;
      const includeUpper = document.getElementById("uppercase").checked;
      const includeLower = document.getElementById("lowercase").checked;
      const includeNumbers = document.getElementById("numbers").checked;
      const includeSymbols = document.getElementById("symbols").checked;

      const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const lower = "abcdefghijklmnopqrstuvwxyz";
      const numbers = "0123456789";
      const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

      let chars = "";
      if (includeUpper) chars += upper;
      if (includeLower) chars += lower;
      if (includeNumbers) chars += numbers;
      if (includeSymbols) chars += symbols;

      if (chars === "") {
        alert("Please select at least one option!");
        return;
      }

      let password = "";
      for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
      }

      document.getElementById("password").value = password;
    }

    function copyPassword() {
      const passwordField = document.getElementById("password");
      passwordField.select();
      document.execCommand("copy");
      alert("Password copied to clipboard!");
    }