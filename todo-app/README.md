# Stage 1: React Todo App 🎯

## 📋 프로젝트 개요
React의 핵심 개념을 학습하기 위한 첫 번째 실습 프로젝트입니다.

## 🚀 실행 방법
```bash
# 브라우저에서 index.html 파일 열기
open index.html
```

## ✅ 구현된 기능
- [x] 할일 추가
- [x] 할일 목록 표시  
- [x] 할일 완료/미완료 토글
- [x] 할일 삭제
- [x] 완료된 할일 시각적 표시
- [x] 총 할일 개수와 완료 개수 표시

## 🧩 컴포넌트 구조
```
App (메인 컴포넌트)
├── AddTodo (할일 추가 폼)
└── TodoList (할일 목록)
    └── TodoItem (개별 할일 아이템)
```

## 🎓 학습 포인트

### 1. React 기본 개념
- **컴포넌트**: 재사용 가능한 UI 단위
- **JSX**: JavaScript 안에서 HTML 작성
- **Props**: 부모에서 자식으로 데이터 전달
- **State**: 컴포넌트의 상태 관리

### 2. Hooks 사용
```javascript
const [todos, setTodos] = useState([]);  // 상태 관리
```

### 3. 이벤트 처리
```javascript
const handleSubmit = (e) => {
    e.preventDefault();  // 기본 동작 방지
    // 할일 추가 로직
};
```

### 4. 조건부 렌더링
```javascript
{todos.length === 0 ? 
    <div>할일이 없습니다</div> : 
    <TodoList todos={todos} />
}
```

### 5. 리스트 렌더링
```javascript
{todos.map(todo => (
    <TodoItem key={todo.id} todo={todo} />
))}
```

## 📊 코드 분석

### 상태 관리
```javascript
const [todos, setTodos] = useState([
    { id: 1, text: 'React 기초 학습하기', completed: false }
]);
```

### 할일 추가
```javascript
const addTodo = (text) => {
    const newTodo = {
        id: Date.now(),  // 고유 ID 생성
        text: text,
        completed: false
    };
    setTodos([...todos, newTodo]);  // 기존 배열에 새 할일 추가
};
```

### 할일 토글
```javascript
const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
};
```

## 🔍 개선 포인트
1. **로컬 스토리지** - 브라우저 새로고침 시 데이터 유지
2. **할일 수정** - 기존 할일 텍스트 편집 기능
3. **필터링** - 전체/완료/미완료 할일 분류
4. **드래그 앤 드롭** - 할일 순서 변경

## 📚 다음 학습 목표
- React Hooks 심화 (useEffect, useContext)
- 컴포넌트 최적화 (memo, useMemo, useCallback)  
- 상태 관리 라이브러리 (Context API)
- API 연동과 비동기 처리