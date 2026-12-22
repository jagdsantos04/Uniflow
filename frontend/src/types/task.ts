import { Priority } from "./priority";
import { Status } from "./status";

export type Task = {
  id: string;
  userId: string;
  title: string;
  subject: string; // is id unit
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  workId?: string;
  priority: Priority;
  status: Status;
  type:"task";
  isNotification: { bell: boolean, daysBefore: number };
};