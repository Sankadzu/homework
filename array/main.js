// Задача 1
const users = [
  { name: 'Alex', age: 24, isAdmin: false },
  { name: 'Bob', age: 13, isAdmin: false },
  { name: 'John', age: 31, isAdmin: true },
  { name: 'Jane', age: 20, isAdmin: false },
]

console.log(users);

users.push(
  { name: 'Ann', age: 19, isAdmin: false },
  { name: 'Jack', age: 43, isAdmin: true }
)

console.log(users);


// Задача 2

function getUserAverageAge(users){
  let sumAge = 0;
  for (let i = 0; i < users.length; i++) {
  sumAge += users[i].age;
  }
  return sumAge / users.length;
}; 

console.log(getUserAverageAge(users));


// Задача 3

function getAllAdmins(users) {
  const admins = [];
  for(let i = 0; i < users.length; i++) {
    if (users[i].isAdmin == true) {
      admins.push(users[i]);
    }
  } 
  return admins;
};
console.log(getAllAdmins(users));


// Задача 4
const numbers = [1,2,3,4,5,6];

function first(arr, n = 1) {
  const arrLength = arr.length;
  if (arrLength < n) {
    console.error(`${n} не может быть меньше длины массива: ${arrLength}`);
    return;
  }

  const newArr = [];
  for (let i = 0; i < n; i++) {
    newArr.push(arr[i]);
  }
  return newArr;
  }

console.log(first(numbers, 2));