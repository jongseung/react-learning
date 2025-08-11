# React 학습 프로젝트

## Stage 1: Todo App

### 📋 과제 요구사항

#### 기본 기능
1. **할일 추가** - 새로운 할일을 입력하고 추가
2. **할일 목록 표시** - 추가된 할일들을 목록으로 표시
3. **할일 완료 처리** - 체크박스로 완료/미완료 상태 변경
4. **할일 삭제** - 불필요한 할일 삭제

#### 기술적 요구사항
- **컴포넌트 분리**: App, TodoList, TodoItem, AddTodo 컴포넌트
- **상태 관리**: useState를 사용한 할일 목록 상태 관리
- **이벤트 처리**: 추가, 완료, 삭제 이벤트 핸들링
- **조건부 렌더링**: 완료된 할일의 스타일 변경

#### 평가 기준
- [ ] 기능이 정상적으로 동작하는가?
- [ ] 컴포넌트가 적절히 분리되어 있는가?
- [ ] 코드가 깔끔하고 이해하기 쉬운가?
- [ ] 변수명과 함수명이 명확한가?

### 🚀 시작하기

1. 프로젝트 클론
```bash
git clone [이 저장소]
cd react-learning
```

2. 개발 브랜치 생성
```bash
git checkout -b stage1/todo-app
```

3. 개발 시작
```bash
npm create vite@latest todo-app -- --template react
cd todo-app
npm install
npm run dev
```

4. 완료 후 제출
```bash
git add .
git commit -m "feat: implement basic todo app functionality"
git push origin stage1/todo-app
```

### 💡 힌트

#### 컴포넌트 구조
```
App
├── AddTodo (할일 추가 폼)
└── TodoList (할일 목록)
    └── TodoItem (개별 할일)
```

#### 상태 구조 예시
```javascript
const [todos, setTodos] = useState([
  { id: 1, text: '리액트 학습하기', completed: false },
  { id: 2, text: 'Todo 앱 만들기', completed: true }
]);
```

### 📚 참고 자료
- React 공식 문서: https://react.dev
- useState Hook: https://react.dev/reference/react/useState
- 이벤트 처리: https://react.dev/learn/responding-to-events