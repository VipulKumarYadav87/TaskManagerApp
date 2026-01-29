import { API } from "./api";
import { Task } from "../types/Task";

export const fetchTasksApi = async (): Promise<Task[]> => {
  const res = await API.get("/tasks");
  return res.data;
};

export const updateTaskApi = async (task: Task) => {
  return API.put(`/tasks/${task.id}`, task);
};
