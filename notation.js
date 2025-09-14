
// Task 1: Create a 2D array (3 shelves with 3 items each)
let library = [
  ["The Hobbit", "1984", "Inception"],
  ["Pride and Prejudice", "The Matrix", "Avatar"],
  ["Hamlet", "Interstellar", "The Lion King"]
];

// Task 2: Access and log all elements using bracket notation with numbers
console.log(library[0][0]); // The Hobbit
console.log(library[0][1]); // 1984
console.log(library[0][2]); // Inception
console.log(library[1][0]); // Pride and Prejudice
console.log(library[1][1]); // The Matrix
console.log(library[1][2]); // Avatar
console.log(library[2][0]); // Hamlet
console.log(library[2][1]); // Interstellar
console.log(library[2][2]); // The Lion King

// Task 3: Access and log all elements using variables as indices
for (let row = 0; row < library.length; row++) {
  for (let item = 0; item < library[row].length; item++) {
    console.log(library[row][item]);
  }
}

// Task 4: Loop to print all items on the second shelf
let secondShelf = 1; // second shelf index
for (let i = 0; i < library[secondShelf].length; i++) {
  console.log(library[secondShelf][i]);
}
