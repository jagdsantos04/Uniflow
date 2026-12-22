import DeleteTaskModal from "@/components/DeleteTaskModal";
import { Suspense } from "react";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string, userId: string}>
}) {
  const { id, userId } = await params;

  return (
    <Suspense fallback={null}>
      <DeleteTaskModal id={id} userId={userId} />
    </Suspense>
  );
}