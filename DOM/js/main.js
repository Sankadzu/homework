"use strict";

// {
//   id: 1,
//   text: "Todo",
//   is_completed: false,
// }

// способ добавления id (но так лучше не делать, тк айдишник внешний, лучше, когда айдишник зависит от функции, а то все можно сломать):

// let id = 1;

// const createTodo = (todos, text) => {
//   const newTodo = {
//     id: 1, 
//     text: text, 
//     is_completed: false
//   };
//   todos.push(newTodo);
//   id++;
//   return newTodo;
// };

const todoKeys = {
  id: "id",
  text: "text",
  is_completed: "is_completed",
};

const todos = [];

const errTodoNotFound = todoId => `Todo with id ${todoId} not found`;

const getNewTodoId = (todos) => 
  todos.reduce((maxId, todo) => Math.max(maxId, todo[todoKeys.id]), 0) + 1;

const createTodo = (todos, text) => {
  const newTodo = {
    [todoKeys.id]: getNewTodoId(todos), 
    [todoKeys.text]: text, 
    [todoKeys.is_completed]: false
  };
  todos.push(newTodo);
  return newTodo;
};

const completeTodoById = (todos, todoId) => {
  const todo = todos.find((todo) => todo[todoKeys.id] === todoId);
  if (!todo) {
    console.error(errTodoNotFound(todoId));
    return null;
  }
  todo[todoKeys.is_completed] = !todo[todoKeys.is_completed];
  return todo;
};

// способ удаления 1
const deleteTodoById = (todos, todoId) => {
  const todoIndex = todos.findIndex((todo) => todo[todoKeys.id] === todoId);
  if  (todoIndex == -1) {
    console.error(errTodoNotFound(todoId));
    return todos; 
  } else {
    todos.splice(todoIndex, 1);
    return todos;
  }
}

// способ удаления 2

// const deleteTodoById = (todos, todoId) => {
//   return todos.filter((todo) => todo[todoKeys.id] !== todoId)
// };

const form = document.querySelector(".form");
const input = document.querySelector(".input");
const ul = document.querySelector(".todos");
const createButton = document.querySelector(".button-create");
const completeButton = document.querySelector(".button-complete");
const deleteButton = document.querySelector(".button-delete");

const createTodoElement = text => {
  const li = document.createElement("li");
  li.classList.add("todo");
  li.innerHTML = `
  <div class="todo-text"></div>
    <div class="todo-actions">
      <button class="button-complete button">&#10004;</button>
      <button class="button-delete button">&#10006;</button>
    </div>`;
    li.querySelector(".todo-text").textContent = text;
    ul.append(li);
}

const handleCreateTodo = (todos, text) => {
  console.log(createTodo(todos, text), createTodoElement(text));
}

createButton.addEventListener("click", () => {
  const text = input.value.trim();
  handleCreateTodo(todos, text);
});
