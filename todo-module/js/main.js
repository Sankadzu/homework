import { getTodosFromLocalStorage } from "./storage.js";
import { renderTodos, initTodoHandlers } from "./dom.js";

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

const todos = getTodosFromLocalStorage() || [];

document.addEventListener("DOMContentLoaded", () => {
  renderTodos(todos);
  initTodoHandlers(todos);
});

// способ удаления 2

// const deleteTodoById = (todos, todoId) => {
//   return todos.filter((todo) => todo[todoKeys.id] !== todoId)
// };



