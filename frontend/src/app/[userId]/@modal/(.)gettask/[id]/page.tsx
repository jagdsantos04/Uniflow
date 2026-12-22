import TaskDetailsModal from "@/components/TaskDetailsModal";
import { Suspense } from "react";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string, userId: string }>
}) {
  const { id, userId } = await params;

  return (
    <Suspense>
      <TaskDetailsModal id={id} userId={userId} />
    </Suspense>
  );
}