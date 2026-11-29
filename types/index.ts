
export type TaskPriority = "High" | "Medium" | "Low";

export interface Task {
  _id: string;
  title: string;
  completed: boolean;
  priority?: TaskPriority;
}

export interface SignInFormData {
  email: string;
  password: string;
}

export interface SignUpFormData {
  name: string;
  email: string;
  password: string;
}

export interface TaskFormData {
  title: string;
  priority: TaskPriority;
}

export interface TaskUpdates {
  title?: string;
  description?: string;
  completed?: boolean;
  priority?: TaskPriority;
}

export interface TokenPayload {
  userId: string;
}
