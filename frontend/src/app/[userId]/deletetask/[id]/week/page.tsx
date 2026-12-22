import DeleteTaskModalWeek from "@/components/DeleteTaskModalWeek";
import { Suspense } from "react";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string, userId: string}>
}) {
  const { id, userId } = await params;

  return (
    <Suspense fallback={null}>
      <DeleteTaskModalWeek id={id} userId={userId} />
    </Suspense>
  );
}