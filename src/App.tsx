import { createEffect, createSignal, createStore, For } from "solid-js";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Checkbox } from "~/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";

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
    <Card class="max-w-150 mx-auto mt-10">
      <CardHeader>
        <CardTitle>Todo</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={addTodo} class="flex items-center gap-1">
          <Input
            type="text"
            value={text()}
            onValueChange={(value) => setText(value)}
          />
          <Button type="submit">追加</Button>
        </form>
        <div class="flex gap-2 mt-4">
          <Button
            variant={filter() === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
          >
            すべて
          </Button>
          <Button
            variant={filter() === "active" ? "default" : "outline"}
            onClick={() => setFilter("active")}
          >
            未完了
          </Button>
          <Button
            variant={filter() === "done" ? "default" : "outline"}
            onClick={() => setFilter("done")}
          >
            完了
          </Button>
        </div>

        <p class="mt-4">残り{remaining()}件</p>

        <ul class="flex flex-col gap-3 mt-4">
          <For each={visibleTodos()}>
            {(todo) => (
              <li class="flex items-center gap-2">
                <Checkbox
                  checked={todo.done}
                  onCheckedChange={() => toggleTodo(todo.id)}
                />
                <span class={{ done: todo.done }}>{todo.text}</span>
                <Button
                  onClick={() => deletedTodo(todo.id)}
                  variant={"destructive"}
                  class="ml-auto"
                >
                  削除
                </Button>
              </li>
            )}
          </For>
        </ul>
      </CardContent>
    </Card>
  );
}
