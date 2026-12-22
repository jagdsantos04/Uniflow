import { Priority } from "./priority";
import { Status } from "./status";
import { Task } from "./task";

export type Work = {
  id: string;
  userId: string;
  title: string;
  subject: string;
  description: string;
  date: string;
  priority: Priority;
  status: Status;
  startTime: string;
  endTime: string;
   type:"work";
  isNotification: { bell: boolean, daysBefore: number };
};