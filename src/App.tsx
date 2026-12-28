import { createEffect, createSignal, createStore, For } from "solid-js";
import "./App.css";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

type Filter = "all" | "active" | "done";

const loadTodos = (): Todo[] => {
  const saved = localStorage.getItem("todos");
  if (!saved) return [];
  return JSON.parse(saved);
};

export default function App() {
  const [todos, setTodo] = createStore<Todo[]>(loadTodos());
  const [text, setText] = createSignal("");
  const [filter, setFilter] = createSignal<Filter>("all");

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

  const visibleTodos = () => {
    if (filter() === "active") return todos.filter((todo) => !todo.done);
    if (filter() === "done") return todos.filter((todo) => todo.done);
    return todos;
  };

  createEffect(
    () => JSON.stringify(todos),
    (json) => {
      localStorage.setItem("todos", json);
    },
  );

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

      <button
        type="button"
        class={{ selected: filter() === "all" }}
        onClick={() => setFilter("all")}
      >
        すべて
      </button>
      <button
        type="button"
        class={{ selected: filter() === "active" }}
        onClick={() => setFilter("active")}
      >
        未完了
      </button>
      <button
        type="button"
        class={{ selected: filter() === "done" }}
        onClick={() => setFilter("done")}
      >
        完了
      </button>

      <p>残り{remaining()}件</p>

      <ul>
        <For each={visibleTodos()}>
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
