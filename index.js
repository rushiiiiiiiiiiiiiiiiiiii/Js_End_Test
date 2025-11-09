// Question: 1
// Write a program to print all elements of a 2D array in spiral order (clockwise).
// Input:
// const matrix = [
// [1, 2, 3, 4],
// [5, 6, 7, 8],
// [9, 10, 11, 12],
// [13, 14, 15, 16]
// ];
// Expected Output:
// 1 2 3 4 8 12 16 15 14 13 9 5 6 7 11 10

// const spiral = (matrix) => {
//   let spiral = []
//   let top = 0
//   let bottom = matrix.length - 1
//   let left = 0
//   let right = matrix[0].length - 1

//   while(top<=bottom && left<=right ){

//     for(let i=left;i<=right;i++){
//       spiral.push(matrix[top][i])
//     }
//     top++

//     for(let i=top;i<=bottom;i++){
//       spiral.push(matrix[i][right])
//     }
//     right--

//     if(top<=bottom){
//       for(let i=right;i>=left;i--){
//       spiral.push(matrix[bottom][i])
//     }
//     bottom--
//     }

//     if(left<=right){
//       for(let i=bottom;i>=top;i--){
//       spiral.push(matrix[i][left])
//     }
//     left++
//     }
//   }
//   return spiral
// };
// console.log(
//   spiral([
//     [1, 2, 3, 4],
//     [5, 6, 7, 8],
//     [9, 10, 11, 12],
//     [13, 14, 15, 16],
//   ])
// );


// Question: 2
// Input:
// const employees = [
// { name: "Amit", dept: "IT" },
// { name: "Riya", dept: "HR" },
// { name: "Meena", dept: "IT" },
// { name: "Sohan", dept: "Finance" },
// { name: "Raj", dept: "HR" }
// ];
// Expected Output:
// {
// IT: 2,
// HR: 2,
// Finance: 1
// }

// const employees = [
//   { name: "Amit", dept: "IT" },
//   { name: "Riya", dept: "HR" },
//   { name: "Meena", dept: "IT" },
//   { name: "Sohan", dept: "Finance" },
//   { name: "Raj", dept: "HR" }
// ];

// let obj = {};

// for (let i = 0; i < employees.length; i++) {
//   if (obj[employees[i].dept]) {
//     obj[employees[i].dept]++;
//   } else {
//     obj[employees[i].dept] = 1; 
//   }
// }
// console.log(obj);


// Question: 3
// Use a flag variable to check if all rows in a 2D array are strictly increasing (each number
// greater than the previous in that row).
// Input:
// const arr = [
// [1, 3, 5],
// [2, 4, 8],
// [10, 9, 12]
// ];
// Output:
// Not strictly increasing
// (If all rows are strictly increasing, output → “All rows are strictly increasing”)

// const arr = [
//   [1, 3, 5],
//   [2, 4, 8],
//   [10, 9, 12]
// ];

// let increasing = true;

// for (let i = 0; i < arr.length; i++) {
//   for (let j = 1; j < arr[i].length; j++) {
//     if (arr[i][j] <= arr[i][j - 1]) {
//       increasing = false;
//       break; 
//     }
//   }
// }
// if (increasing) {
//   console.log("All rows are strictly increasing");
// } else {
//   console.log("Not strictly increasing");
// }


// Question: 4
// Write a program to filter students whose names include a given substring (case
// insensitive) and then sort them alphabetically by name.
// Input:
// const students = [
// { name: "Swaraj", score: 85 },
// { name: "Rohit", score: 90 },
// { name: "Samiksha", score: 88 },
// { name: "Samar", score: 92 },
// { name: "Anchal", score: 80 }
// ];
// const keyword = "sa";
// Expected Output:
// Filtered and Sorted Students:
// [
// { name: "Samiksha", score: 88 },
// { name: "Samar", score: 92 },
// { name: "Swaraj", score: 85 }
// ]

// const students = [
// { name: "Swaraj", score: 85 },
// { name: "Rohit", score: 90 },
// { name: "Samiksha", score: 88 },
// { name: "Samar", score: 92 },
// { name: "Anchal", score: 80 }
// ];
// const keyword = "sa";

// const filter = students.filter((data)=> data.name.toLocaleLowerCase().includes(keyword.toLocaleLowerCase()))
// console.log(filter)