
import UpdateTaskModal from "@/components/UpdateTaskModal";
import { Suspense } from "react";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;

  return (
    <Suspense fallback={null}>
      <UpdateTaskModal id={id} />
    </Suspense>
  );
}