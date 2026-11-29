
"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "@/lib/taskService";

import type { Task, TaskFormData } from "@/types";
import { UI_STYLES, PRIORITY_OPTIONS } from "@/constants";

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>();

  // Get tasks from database
  async function fetchTasks() {
    try {
      setError("");

      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.log(error);
      setError("Could not load tasks.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  // Logout user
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

      window.location.href = "/signin";
    } catch (error) {
      console.log(error);
      setError("Could not logout. Please try again.");
      setLoggingOut(false);
    }
  }

  // Add new task
  async function addTask(formData: TaskFormData) {
    try {
      setSaving(true);
      setError("");

      const data = await createTask(
        formData.title.trim(),
        formData.priority
      );

      setTasks((previousTasks) => [data.task, ...previousTasks]);

      reset();
    } catch (error) {
      console.log(error);
      setError("Could not add task.");
    } finally {
      setSaving(false);
    }
  }

  // Complete or undo task
  async function toggleTask(task: Task) {
    try {
      setError("");

      await updateTask(task._id, !task.completed);

      setTasks((previousTasks) =>
        previousTasks.map((item) =>
          item._id === task._id
            ? { ...item, completed: !item.completed }
            : item
        )
      );
    } catch (error) {
      console.log(error);
      setError("Could not update task.");
    }
  }

  // Delete task
  async function removeTask(id: string) {
    try {
      setError("");

      await deleteTask(id);

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== id)
      );
    } catch (error) {
      console.log(error);
      setError("Could not delete task.");
    }
  }

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <main className={UI_STYLES.page}>

      {/* Header */}
      <header className={UI_STYLES.header}>
        <h1 className={UI_STYLES.logo}>TaskFlow</h1>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className={UI_STYLES.dangerButton}
        >
          {loggingOut ? "Logging out..." : "Logout"}
        </button>
      </header>

      {/* Dashboard Heading */}
      <section className={UI_STYLES.dashboardIntro}>
        <h2 className={UI_STYLES.pageHeading}>Dashboard</h2>

        <p className={`mt-2 ${UI_STYLES.mutedText}`}>
          Welcome! Manage your daily tasks here.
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

          <button
            type="submit"
            disabled={saving}
            className={UI_STYLES.primaryButton}
          >
            {saving ? "Adding..." : "Add Task"}
          </button>
        </form>

      </section>

      {/* Error Message */}
      {error && (
        <p className={UI_STYLES.errorMessage}>
          {error}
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
                  <button
                    onClick={() => toggleTask(task)}
                    className={`${UI_STYLES.taskButton} ${
                      task.completed
                        ? UI_STYLES.completedButton
                        : UI_STYLES.incompleteButton
                    }`}
                  >
                    {task.completed ? "Completed" : "Complete"}
                  </button>

                  <button
                    onClick={() => removeTask(task._id)}
                    className={UI_STYLES.deleteButton}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}

        </div>
      </section>

    </main>
  );
}
