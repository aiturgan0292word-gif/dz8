function findMax(numbers) {
  if (numbers.length === 0) return undefined;
  return Math.max(...numbers);
}

const result1 = findMax([1, 5, 2, 9, 3]);
const result2 = findMax([-10, -5, -22, -2]);
const result3 = findMax([42]);
const result4 = findMax([1.5, 2.8, 0.9, 2.7]);

console.log("Максимум в первом массиве:", result1);
console.log("Максимум во втором массиве:", result2);
console.log("Максимум в третьем массиве:", result3);
console.log("Максимум в четвертом массиве:", result4);