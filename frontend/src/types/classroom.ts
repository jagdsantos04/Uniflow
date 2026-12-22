
export interface Recurrence {
  enabled: boolean;
  frequency: "daily" | "weekly" | "monthly";
  daysOfWeek?: number[]; // 0 = domingo, 1 = segunda
  endDate?: string;
}
export type Classroom = {
  id: string;
  userId: string;
  title: string;
  subject: string;
  description: string;
  date: string;
  recurrence?: Recurrence;
  days: string;
  startTime: string;
  endTime: string;
  type: "classroom",
  repeat: boolean
};