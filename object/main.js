// Задача 1
const person = {
  name: "Daria",
  age: 23,
  isStudent: true,
  hobby: "gaming",
};

console.log(person);

// Задача 2
const object = {};

function isEmpty(object) {
  if(object.anyKey == undefined) {
    return true;
  } else {
    return false;
  }
}

console.log(isEmpty(object));

// Задача 3
// честно, я не совсем поняла задачу, а именно причем тут task, если оно будто бы дальше не фигурирует, в общем поэтому я объединила task и modifications, чтобы оно было задействовано

const task = {
  title: "Заголовок",
  description: "Описание",
  isCompleted: true,
};

const modifications = {
  quote: "Цитата",
  paragraph: "Параграф",
};

function cloneAndModify(task, modifications) {
  const newObject = { ...task, ...modifications };
  return newObject;
};

const objectsSum = cloneAndModify(task, modifications);
console.log(objectsSum);

for(const key in objectsSum) {
  console.log(`${key}:`,objectsSum[key])
};

// Задача 4
const myObject = {
  method1() {
    console.log("Метод 1 вызван");
  },
  method2() {
    console.log("Метод 2 вызван");
  },
  property: "Это не метод",
};

// каюсь тут я подглядела сама не смогла додуматься 

function callAllMethods(myObject) {
  for (const myKey in myObject) {
    if (typeof myObject[myKey] === "function") {
      myObject[myKey]();
    }
  }
};

callAllMethods(myObject);

