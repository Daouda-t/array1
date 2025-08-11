let numbers = [3, 7, -2, 5, 8, 1, 2, 5, 6, -4]

let sorted = numbers.sort((a, b) => a - b)

console.log(sorted);


//let sorted2 = numbers.sort((a, b) => b - a)
//console.log(sorted2);

let sorted2 = sorted.reverse()
console.log(sorted2);
