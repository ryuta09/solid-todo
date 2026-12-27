import { createSignal, createStore, For } from "solid-js";
import "./App.css";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

export default function App() {
  const [todos, setTodo] = createStore<Todo[]>([
    { id: 1, text: "Solid.js学習中", done: false },
    { id: 2, text: "買い物", done: false },
  ]);
  const [text, setText] = createSignal("");

  const addTodo = (event: SubmitEvent) => {
    event.preventDefault();
    if (!text().trim()) return;
    setTodo((draft) => {
      draft.push({ id: Date.now(), text: text(), done: false });
    });
    setText("");
  };

  const toggleTodo = (id: number) => {
    setTodo((draft) => {
      const todo = draft.find((item) => item.id === id);
      if (todo) {
        todo.done = !todo.done;
      }
    });
  };
  const deletedTodo = (id: number) => {
    setTodo((draft) => draft.filter((item) => item.id !== id));
  };

  const remaining = () => todos.filter((todo) => !todo.done).length;

  return (
    <>
      <form onSubmit={addTodo}>
        <input
          type="text"
          value={text()}
          onInput={(e) => setText(e.currentTarget.value)}
        />
        <button type="submit">追加</button>
      </form>

      <p>残り{remaining()}件</p>

      <ul>
        <For each={todos}>
          {(todo) => (
            <li>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />
              <span class={{ done: todo.done }}>{todo.text}</span>
              <button onClick={() => deletedTodo(todo.id)}>削除</button>
            </li>
          )}
        </For>
      </ul>
    </>
  );
}
