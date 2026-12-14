import { useState } from "react";
import { Input, Button } from "@heroui/react";

type Task = {
  id: number;
  name: string;
};

type Props = {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

const AddTask = ({ tasks, setTasks }: Props) => {
  const [newTask, setNewTask] = useState<string>("");
  return (
    <>
      <h2>Add a new task</h2>

      <div className="add-task">
        <Input
          aria-label="Name"
          className="task-input"
          placeholder="Enter a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          id="task"
        />

        <Button
          className="add-button"
          onClick={(e) => {
            e.preventDefault();
            if (!newTask.trim()) return;

            setTasks(() => [
              ...tasks,
              { id: Date.now(), name: newTask.trim() },
            ]);

            setNewTask("");
          }}
        >
          Add Task
        </Button>
      </div>
    </>
  );
};

export default AddTask;
