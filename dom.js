// let body= document.body; // Select the <body> element
//             let section = document.createElement("section"); // Create a <section> element
//             // section.append("This is Text Information"); 
//             let div = document.createElement("div"); // Create a <div> element
//                 body.append(section); // Append the <section> element to the <body> element
//                 section.append(div); 


// document.getElementById('textInput').addEventListener('keydown', 
// function(event) { 
// console.log('Key pressed:', event.key); // Logs the key name (e.g., "Enter", "a") 
// console.log('Key code:', event.code); // Logs the physical key code (e.g., "KeyA", "Enter") 
// }); 

// console.log("Start"); 
// for (let i = 0; i < 1e9; i++) {

// } // Simulates a time-consuming task 
// console.log("End"); 
// console.log("Start");
// setTimeout(() => {
//     console.log("Processing…");
// }, 2000);
// console.log("End");
// const timeoutID = setTimeout(() => console.log("This will not execute"), 1000); 
// clearTimeout(timeoutID);
// test change
const x = 10;
const y = 20;
const sum = x + y;
console.log(`The sum of ${x} and ${y} is: ${sum}`);


let counter = 0; 
const intervalID = setInterval(() => { 
	console.log(`Count: ${++counter}`); 
	if (counter === 5) 
		clearInterval(intervalID); // Stops after 5 iterations }, 	1000);
})
