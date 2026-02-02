// Function===================================
// Task 01.....
console.log("Task 01====================================================================");

function print() {
    console.log("Hello World");
}

print();



// Task 02.....
console.log("Task 02====================================================================");

function greet(name) {
    console.log(`Hello ${name}`);
}
greet("Zubair");
greet("Ali");
greet("Ahmed");



// Task 03....
console.log("Task 03=====================================================================");

function text() {
    
    return 2
}

let task = text();
console.log(task);



// Task 04........
console.log("Task 04=====================================================================");

function add(a, b, op) {
    if (op === "+") {
        return a + b;
    }

    if (op === "-") {
        return a - b;
    }

    if (op === "*") {
        return a * b;
    }

    if (op === "/") {
        return a / b;
    }

    return "functon is not available"


}

let result = add(2, 4, "min");
console.log(result);



// let products = [
//     {
//       id: 101,
//       title: "Mobile",
//       variations: [
//         { id: 1, color: "black", price: 5000, quantity: 5 },
//         { id: 2, color: "white", price: 6000, quantity: 4 },
//         { id: 3, color: "green", price: 7000, quantity: 3 },
//       ],
//       reviews: [
//         {
//           id: 110,
//           name: "Ahmed",
//           rating: 4.5,
//           comment: "very good product",
//           date: "1/26/2026",
//           status: false,
//         },
//         {
//           id: 111,
//           name: "Ali",
//           rating: 5.0,
//           comment: "very good product",
//           date: "1/26/2026",
//           status: true,
//         },
//         {
//           id: 112,
//           name: "Baber",
//           rating: 3.0,
//           comment: "bad product",
//           date: "1/26/2026",
//           status: true,
//         },
//         {
//           name: "Mujtaba",
//           rating: 4.0,
//           comment: "good product",
//           date: "1/26/2026",
//           status: false,
//         },
//       ],
//     },
//     {
//       id: 102,
//       title: "Airpod",
//       variations: [
//         { id: 1, color: "black", price: 3000, quantity: 10 },
//         { id: 2, color: "red", price: 4000, quantity: 2 },
//         { id: 3, color: "silver", price: 5000, quantity: 1 },
//       ],
//       reviews: [
//         {
//           id: 110,
//           name: " Zubair",
//           rating: 5.0,
//           comment: "very good product",
//           date: "1/26/2026",
//           status: false,
//         },
//         {
//           id: 111,
//           name: "Rehman",
//           rating: 4.5,
//           comment: "very good product",
//           date: "1/26/2026",
//           status: true,
//         },
//         {
//           id: 112,
//           name: "Baber",
//           rating: 3.0,
//           comment: "bad product",
//           date: "1/26/2026",
//           status: true,
//         },
//       ],
//     },
//   ];let products = [
//     {
//       id: 101,
//       title: "Mobile",
//       variations: [
//         { id: 1, color: "black", price: 5000, quantity: 5 },
//         { id: 2, color: "white", price: 6000, quantity: 4 },
//         { id: 3, color: "green", price: 7000, quantity: 3 },
//       ],
//       reviews: [
//         {
//           id: 110,
//           name: "Ahmed",
//           rating: 4.5,
//           comment: "very good product",
//           date: "1/26/2026",
//           status: false,
//         },
//         {
//           id: 111,
//           name: "Ali",
//           rating: 5.0,
//           comment: "very good product",
//           date: "1/26/2026",
//           status: true,
//         },
//         {
//           id: 112,
//           name: "Baber",
//           rating: 3.0,
//           comment: "bad product",
//           date: "1/26/2026",
//           status: true,
//         },
//         {
//           name: "Mujtaba",
//           rating: 4.0,
//           comment: "good product",
//           date: "1/26/2026",
//           status: false,
//         },
//       ],
//     },
//     {
//       id: 102,
//       title: "Airpod",
//       variations: [
//         { id: 1, color: "black", price: 3000, quantity: 10 },
//         { id: 2, color: "red", price: 4000, quantity: 2 },
//         { id: 3, color: "silver", price: 5000, quantity: 1 },
//       ],
//       reviews: [
//         {
//           id: 110,
//           name: " Zubair",
//           rating: 5.0,
//           comment: "very good product",
//           date: "1/26/2026",
//           status: false,
//         },
//         {
//           id: 111,
//           name: "Rehman",
//           rating: 4.5,
//           comment: "very good product",
//           date: "1/26/2026",
//           status: true,
//         },
//         {
//           id: 112,
//           name: "Baber",
//           rating: 3.0,
//           comment: "bad product",
//           date: "1/26/2026",
//           status: true,
//         },
//       ],
//     },
//   ];