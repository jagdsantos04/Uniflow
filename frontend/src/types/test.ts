export type Test = {
  id: string;
  userId: string;
  title: string;
  subject: string;
  date: string;
  startTime: string;
  endTime: string;
  type:"test";
  isNotification: { bell: boolean, daysBefore: number };
};