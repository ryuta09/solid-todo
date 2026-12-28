import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import type { Todo } from "../type";

type TodoItemProps = {
  todo: Todo;
  onChecked: () => void;
  onDeleted: () => void;
};

export default function TodoItem(props: TodoItemProps) {
  return (
    <li class="flex items-center gap-2">
      <Checkbox checked={props.todo.done} onCheckedChange={props.onChecked} />
      <span class={{ done: props.todo.done }}>{props.todo.text}</span>
      <Button onClick={props.onDeleted} variant={"destructive"} class="ml-auto">
        削除
      </Button>
    </li>
  );
}
