import { createSignal, createStore, For } from "solid-js";
import logo from "./logo.svg";
import "./App.css";

type Todos = {
  id: number;
  text: string;
  done: boolean;
};

export default function App() {
  const [todos, setTodo] = createStore<Todos[]>([
    { id: 1, text: "Solid.js学習中", done: false },
    { id: 2, text: "買い物", done: false },
  ]);
  const [text, setText] = createSignal('');

  const addTest = (event: SubmitEvent) => {
    event.preventDefault()
    if(!text()) return
    setTodo((draft) => { 
      draft.push({id: Date.now(), text: text(), done: false})
     })
    setText('')
  }
  return (
    <>
      <form onSubmit={addTest}>
        <input type="text" value={text()} onInput={(e) => setText(e.currentTarget.value)}/>
        <button type="submit">追加</button>
      </form>
      
      <ul>
        <For each={todos}>{(todo) => <li>{todo.text}</li>}</For>
      </ul>
    </>
  );
}
