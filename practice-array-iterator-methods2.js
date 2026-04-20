//Task 1: Using forEach()
let cities = ["Vizag", "Hyderabad", "Goa", "Kochi", "coorg"];
let citiesCap = cities.forEach(city => {
    console.log(city.toUpperCase());
});
//Expected output in console
//VIZAG
//HYDERABAD
//GOA
//KOCHI
//COORG

//Task 2: Transforming with map()
let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(num => num * num);
console.log(squares);
//Expected output
//[ 1, 4, 9, 16, 25 ]

//Task 3: Filtering with filter()
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score => score >= 80);
console.log(highScores);
//Expected output
//[ 85, 90, 100 ]


//Task 4: Finding with find() and findIndex()
let favoriteFood = ["Biryani", "Idli", "Dosa", "Poori", "Samosa", "Bagel"];
let foodItem = favoriteFood.find(food => food.length > 4);
let foodIndex = favoriteFood.findIndex(food => food.length > 4);
console.log(foodItem); //Biryani
console.log(foodIndex); //0

//Task 5: Checking conditions with some() and every()
let temperatures = [78, 80, 85, 90, 66];
let above90 = temperatures.some(temp => temp > 90);
let allAbove50 = temperatures.every(temp => temp > 50);
console.log([above90, allAbove50]); //[ false, true ]

//Task 6: Reducing with reduce()
let totalBudget = 200;
let prices = [45, 20, 35, 15];
let remainingBudget = prices.reduce((total, price) => total - price, totalBudget);
console.log(remainingBudget); //85


