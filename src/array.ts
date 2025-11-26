const nums: number[] = [1.1111, 2.2222, 3.3333, 4.4444, 5.5555, 6.6666, 7.7777];

nums.forEach((num) => {
  console.log(num.toFixed(2));
});

const testNums: string[] = nums.map((num) => num.toFixed(1));
console.log(testNums);
