import TaskDetailsModalWeek from "@/components/TaskDetailsModalWeek";
import { Suspense } from "react";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string, userId: string }>
}) {
  const { id, userId } = await params;

  return (
    <Suspense>
      <TaskDetailsModalWeek id={id} userId={userId} />
    </Suspense>
  );
}