// export type Notification = {
//   id: string;
//   title: string;
//   message: string;
//   type: "task" | "deadline" | "system";
//   taskId?: string;
//   userId: string;
//   read: boolean;
// };

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  taskId?: string;
}