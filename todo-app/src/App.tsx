import { useState } from "react";
import { type TodoData } from "./types/Todo";

function App() {
  const [todos, setTodos] = useState<TodoData[]>([
    { id: 1, title: "예시1 할 일", completed: true, createdAt: new Date() },
  ]);

  return (
    <div
      className="App flex flex-col items-center p-4 
  min-h-screen bg-gray-50"
    >
      <h1
        className="text-blue-600 text-3xl font-bold 
  mb-6"
      >
        📝 Todo App 만들기
      </h1>

      <div
        className="add-todo flex gap-2 w-full max-w-md 
  mb-6"
      >
        <input
          type="text"
          placeholder="할 일을 입력하세요"
          className="border border-gray-300 p-3 rounded-xl 
  flex-1 focus:outline-none focus:border-blue-500"
        />
        <button
          className="bg-blue-500 text-white py-3 px-6 
  rounded-xl hover:bg-blue-600 transition-colors"
        >
          추가
        </button>
      </div>

      <div className="todo-container w-full max-w-md">
        <h2
          className="text-lg font-semibold mb-4 
  text-gray-700"
        >
          할 일 목록
        </h2>
        <ul
          className="todo-list bg-white rounded-lg 
  shadow-sm"
        >
          {todos.map((todo: TodoData) => (
            <li
              key={todo.id}
              className="todo-item flex items-center py-3 
  px-4 border-b border-gray-100"
            >
              <input
                type="checkbox"
                className="mr-3"
                checked={todo.completed}
              />
              <span
                className={`flex-1 ${
                  todo.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {todo.title}
              </span>
              <button
                className="text-red-500 
  hover:text-red-700 transition-colors"
              >
                삭제
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
export default App;
