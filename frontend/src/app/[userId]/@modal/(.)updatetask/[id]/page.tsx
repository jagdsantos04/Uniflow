import UpdateTaskModal from "@/components/UpdateTaskModal";
import { Suspense } from "react";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string, userId: string }>
}) {
  const { id, userId } = await params;

  return (
    <Suspense fallback={null}>
      <UpdateTaskModal id={id} userId={userId}/>
    </Suspense>
  );
}