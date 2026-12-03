
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "@/lib/taskService";

import type { Task, TaskFormData } from "@/types";
import { UI_STYLES, PRIORITY_OPTIONS } from "@/constants";
import Button from "@/components/Button";
import { useUserStore } from "@/store/userStore";

export default function Dashboard() {
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  const queryClient = useQueryClient();

  const user = useUserStore((state) => state.user);
  const clearUser = useUserStore((state) => state.clearUser);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>();

  // Fetch Tasks
  const {
  data: tasks = [],
  isPending: loading,
  isError,
} = useQuery<Task[]>({
  queryKey: ["tasks"],
  queryFn: getTasks,
});

  // Add Task
  const addTaskMutation = useMutation({
    mutationFn: (formData: TaskFormData) =>
      createTask(formData.title.trim(), formData.priority),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      reset();
    },

    onError: (error) => {
      console.log(error);
      setError("Could not add task.");
    },
  });

  // Update Task
  const updateTaskMutation = useMutation({
    mutationFn: (task: (typeof tasks)[number]) =>
      updateTask(task._id, !task.completed),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },

    onError: (error) => {
      console.log(error);
      setError("Could not update task.");
    },
  });

  // Delete Task
  const deleteTaskMutation = useMutation({
    mutationFn: (id: string) => deleteTask(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },

    onError: (error) => {
      console.log(error);
      setError("Could not delete task.");
    },
  });

  async function handleLogout() {
    try {
      setLoggingOut(true);
      setError("");

      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      clearUser();
      window.location.href = "/signin";
    } catch (error) {
      console.log(error);
      setError("Could not logout. Please try again.");
      setLoggingOut(false);
    }
  }

  function addTask(formData: TaskFormData) {
    setError("");
    addTaskMutation.mutate(formData);
  }

  function toggleTask(task: (typeof tasks)[number]) {
    setError("");
    updateTaskMutation.mutate(task);
  }

  function removeTask(id: string) {
    setError("");
    deleteTaskMutation.mutate(id);
  }

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <main className={UI_STYLES.page}>
      {/* Header */}
      <header className={UI_STYLES.header}>
        <h1 className={UI_STYLES.logo}>TaskFlow</h1>

        <div className={UI_STYLES.headerActions}>
          {user && (
            <div className={UI_STYLES.userInfo}>
              <p className={UI_STYLES.userName}>
                {user.name}
              </p>

              <p className={UI_STYLES.userEmail}>
                {user.email}
              </p>
            </div>
          )}

          <Button
            text={loggingOut ? "Logging out..." : "Logout"}
            variant="danger"
            onClick={handleLogout}
            disabled={loggingOut}
          />
        </div>
      </header>

      {/* Dashboard Heading */}
      <section className={UI_STYLES.dashboardIntro}>
        <h2 className={UI_STYLES.pageHeading}>Dashboard</h2>

        <p className={`mt-2 ${UI_STYLES.mutedText}`}>
          Welcome, {user?.name}!
        </p>
      </section>

      {/* Statistics */}
      <section className={UI_STYLES.statisticsGrid}>
        <div className={UI_STYLES.card}>
          <p className={UI_STYLES.mutedText}>Total Tasks</p>
          <h3 className={UI_STYLES.statisticNumber}>
            {tasks.length}
          </h3>
        </div>

        <div className={UI_STYLES.card}>
          <p className={UI_STYLES.mutedText}>Completed</p>
          <h3 className={UI_STYLES.completedNumber}>
            {completedTasks}
          </h3>
        </div>

        <div className={UI_STYLES.card}>
          <p className={UI_STYLES.mutedText}>Pending</p>
          <h3 className={UI_STYLES.pendingNumber}>
            {tasks.length - completedTasks}
          </h3>
        </div>
      </section>

      {/* Add Task Form */}
      <section className={UI_STYLES.addTaskSection}>
        <h3 className={UI_STYLES.heading}>Add New Task</h3>

        <form
          onSubmit={handleSubmit(addTask)}
          className={UI_STYLES.form}
        >
          <div className="flex-1">
            <input
              type="text"
              placeholder="Enter task name"
              {...register("title", {
                required: "Task name is required",
                validate: (value) =>
                  value.trim().length > 0 ||
                  "Task name cannot be empty",
              })}
              className={UI_STYLES.input}
            />

            {errors.title && (
              <p className={UI_STYLES.validationError}>
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <select
              {...register("priority", {
                required: "Please select a priority",
              })}
              className={UI_STYLES.input}
              defaultValue=""
            >
              <option value="" disabled>
                Select Priority
              </option>

              {PRIORITY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {errors.priority && (
              <p className={UI_STYLES.validationError}>
                {errors.priority.message}
              </p>
            )}
          </div>

          <Button
            text={
              addTaskMutation.isPending ? "Adding..." : "Add Task"
            }
            type="submit"
            disabled={addTaskMutation.isPending}
          />
        </form>
      </section>

      {/* Error Message */}
      {(error || isError) && (
        <p className={UI_STYLES.errorMessage}>
          {error || "Could not load tasks."}
        </p>
      )}

      {/* Task List */}
      <section className={UI_STYLES.taskListSection}>
        <h3 className={UI_STYLES.heading}>My Tasks</h3>

        <div className={UI_STYLES.taskList}>
          {loading ? (
            <p className={UI_STYLES.mutedText}>
              Loading tasks...
            </p>
          ) : tasks.length === 0 ? (
            <p className={UI_STYLES.mutedText}>
              No tasks found. Add your first task!
            </p>
          ) : (
            tasks.map((task) => (
              <div
                key={task._id}
                className={UI_STYLES.taskItem}
              >
                <div>
                  <span
                    className={
                      task.completed
                        ? UI_STYLES.completedTask
                        : UI_STYLES.pendingTask
                    }
                  >
                    {task.title}
                  </span>

                  <p className={UI_STYLES.smallMutedText}>
                    Priority: {task.priority || "Not set"}
                  </p>
                </div>

                <div className={UI_STYLES.taskActions}>
                  <Button
                    text={task.completed ? "Completed" : "Complete"}
                    variant={
                      task.completed
                        ? "completed"
                        : "incomplete"
                    }
                    onClick={() => toggleTask(task)}
                  />

                  <Button
                    text="Delete"
                    variant="delete"
                    onClick={() => removeTask(task._id)}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
