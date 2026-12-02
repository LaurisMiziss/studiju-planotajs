import { useRouter } from "expo-router";
import { useTasks } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";

export default function AddTaskScreen() {
  const router = useRouter();
  const { addTask } = useTasks();

  return (
    <TaskForm
      submitLabel="Saglabāt uzdevumu"
      onSubmit={({ title, dueDate }) => {
        addTask(title, dueDate);
        router.replace("/");
      }}
    />
  );
}