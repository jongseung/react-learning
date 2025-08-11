function App() {
  return (
    <div className="App flex flex-col items-center p-4 ">
      <h1 className="text-blue-500 text-2xl font-bold">📝 Todo App 만들기</h1>
      <div className="add-todo flex justify-between w-full mt-4 ">
        <input
          type="text"
          placeholder="할 일을 입력하세요"
          className="border p-2 border-rounded rounded-xl w-full"
        />
        <button className="bg-blue-500 text-white py-2 px-6 border-rounded rounded-xl hover:bg-blue-600">
          추가
        </button>
      </div>
      <div className="todo-container w-full mt-4 px-10">
        <h2>할 일 목록</h2>
        <ul className="todo-list">
          <li className="todo-item flex justify-between items-center">
            <input type="checkbox" placeholder="할 일 완료" />
            <span className="flex-1 px-3">예시1 할 일</span>
            <button>삭제</button>
          </li>
          <li className="todo-item">
            <input type="checkbox" placeholder="할 일 완료" />
            <span>예시2 할 일</span>
            <button>삭제</button>
          </li>
          <li className="todo-item">
            <input type="checkbox" placeholder="할 일 완료" />
            <span>예시3 할 일</span>
            <button>삭제</button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default App;
