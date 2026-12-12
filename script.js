
// This array stores all the products available in my neighborhood store.
// Using an array allows me to keep multiple product names together.
const inventory = ["Milk", "Bread", "Eggs", "Rice", "Apples"];

 // This heading identifies the list of products displayed in the console.
console.log("Store Inventory:");

// This for loop starts at index 0 and goes through each product in the inventory.
for (let i = 0; i < inventory.length; i++) {

    // The loop uses the current index to display each product name.
    console.log(inventory[i]);

}
