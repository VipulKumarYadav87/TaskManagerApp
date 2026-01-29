// src/context/TaskContext.tsx
import React, { createContext, useState, useEffect } from "react";
import { API } from "../api/api";
import { getData, saveData } from "../utils/storage";
import { isConnected } from "../utils/network";

interface Task {
  id: number;
  title: string;
  status: string;
  remarks: string;
}

interface TaskContextType {
  tasks: Task[];
  fetchTasks: () => Promise<void>;
  updateTask: (task: Task) => void;
  lastSynced: string | null;
  syncTasks: () => void;
}

export const TaskContext = createContext<TaskContextType>({} as TaskContextType);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [lastSynced, setLastSynced] = useState<string | null>(null);
  const [pendingUpdates, setPendingUpdates] = useState<Task[]>([]); // store offline changes

  const fetchTasks = async () => {
    if (await isConnected()) {
      try {
        const res = await API.get("/tasks");
        setTasks(res.data);
        saveData("tasks", res.data);
        const now = new Date().toISOString();
        setLastSynced(now);
        saveData("lastSynced", now);
      } catch (err) {
        console.log("Error fetching tasks", err);
        const cached = await getData("tasks");
        if (cached) setTasks(cached);
      }
    } else {
      // offline: load cached tasks
      const cached = await getData("tasks");
      if (cached) setTasks(cached);
    }
  };

  const updateTask = (updatedTask: Task) => {
    setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
    setPendingUpdates((prev) => [...prev.filter((t) => t.id !== updatedTask.id), updatedTask]); // add to pending

    // attempt immediate sync if online
    isConnected().then((online) => {
      if (online) syncTasks();
    });
  };

  const syncTasks = async () => {
    if (!(await isConnected()) || pendingUpdates.length === 0) return;

    for (let task of pendingUpdates) {
      try {
        await API.put(`/tasks/${task.id}`, task);
      } catch (err) {
        console.log("Failed to sync task", task.id);
      }
    }
    setPendingUpdates([]);
    const now = new Date().toISOString();
    setLastSynced(now);
    saveData("lastSynced", now);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <TaskContext.Provider value={{ tasks, fetchTasks, updateTask, lastSynced, syncTasks }}>
      {children}
    </TaskContext.Provider>
  );
};
