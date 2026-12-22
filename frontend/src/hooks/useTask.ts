"use client";

import { useState } from "react";
import { Task } from "@/types/task";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Adicionar tarefa
  const addTask = (task: Task) => {
    setTasks((prev) => [...prev, task]);
  };

  // Eliminar tarefa
  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task: Task) => task.id !== id));
  };

  // Editar tarefa
  const updateTask = (id: string, updatedTask: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, ...updatedTask } : task
      )
    );
  };

  // Concluir tarefa
  const completeTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status ===  "Concluída" ? "Pendente" :  "Concluída",
            }
          : task
      )
    );
  };

  console.log(tasks)

  return {
    tasks,
    addTask,
    deleteTask,
    updateTask,
    completeTask,
  };
}