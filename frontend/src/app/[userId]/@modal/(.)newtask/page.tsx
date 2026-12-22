import PageNewTask from "@/components/PageNewTask";
import { Suspense } from "react";

export default async function Page({
  params,
}: {
  params: Promise<{ userId: string }>
}) {
  const { userId } = await params;

  return (
    <Suspense fallback={null}>
      <PageNewTask userId={userId} />
    </Suspense>
  );
}