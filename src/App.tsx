import { useState, useEffect } from "react";
import "./App.css";
export type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

function App() {
  // ローカルストレージからTodoリストを取得
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todoapp"); // "todoapp"というキーで保存された文字列を取り出す
    // 保存されたデータがあればJSONを元に戻して使う
    if (saved) {
      return JSON.parse(saved);
    } else {
      return [];
    }
  });
  // 新しく追加：入力中の文字を管理するState
  const [inputText, setInputText] = useState("");
  // 新しく追加：追加ボタンを押したときの関数
  const handleAdd = () => {
    if (inputText === "") return;
    //　新しいTodoリストを作成
    const newTodo: Todo = {
      id: todos.length + 1,
      text: inputText,
      completed: false,
    };
    setTodos([...todos, newTodo]); // リストの更新
    setInputText(""); // 入力欄を空にする
  };
  // 保存
  useEffect(() => {
    localStorage.setItem("todoapp", JSON.stringify(todos));
  }, [todos]);
  // タスクの削除機能
  const handleDelete = (id: number) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  };
  // 完了・未完了の切り替え機能
  const handleToggle = (id: number) => {
    const newTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });

    setTodos(newTodos);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "0 auto" }}>
      <h1>Todo App</h1>

      {/* 入力フォーム */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="タスクを入力"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          style={{ padding: "5px", flexGrow: 1 }}
        />
        <button onClick={handleAdd}>追加</button>
      </div>

      {/* Todoリスト表示 */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "10px",
              borderBottom: "1px solid #ccc",
              paddingBottom: "5px",
            }}
          >
            {/* チェックボックス */}
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggle(todo.id)}
            />

            {/* テキスト表示 */}
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                flexGrow: 1,
                color: todo.completed ? "grey" : "black",
              }}
            >
              {todo.text} {todo.completed ? "(完了)" : "(未完了)"}
            </span>
            {/* 削除ボタン */}
            <button onClick={() => handleDelete(todo.id)}>削除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;
