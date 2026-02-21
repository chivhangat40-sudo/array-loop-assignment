let fruits = ["Apple", "Banana", "Mango", "Orange", "Pineapple"];

console.log("=== Fruits List ===\n");

fruits.forEach((fruit, index) => {
  console.log(`Item ${index + 1}: ${fruit}`);
});

console.log(`\nTotal number of fruits: ${fruits.length}`);
