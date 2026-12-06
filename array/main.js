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

let sumAge = 0;

function getUserAverageAge(users){
  for (let i = 0; i < users.length; i++) {
  sumAge += users[i].age;
  }
  return averageAge = sumAge / users.length;
}

getUserAverageAge(users);

console.log(averageAge);

// Задача 3

function getAllAdmins(users) {
  for(let i = 0; i < users.length; i++) {
    if (users[i].isAdmin == true) {
      console.log(users[i]);
    }
  } 
  return
}
getAllAdmins(users);


// Задача 4
const numbers = [1,2,3,4,5,6];

function first(arr, n) {
  for (i = 1; i <= n; i++) {
    console.log([i]);
  }
  if (n == 0) {
    console.log(Array());
  } else if (n == undefined) {
    console.log([arr[0]])
  }
  return
}

first(numbers, 5);