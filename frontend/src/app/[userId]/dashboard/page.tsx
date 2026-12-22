import Dashboard from "@/components/Dashboard";
import { Suspense } from "react";

export default async function Page({
  params,
}: {
  params: Promise<{ userId: string }>
}) {
  const { userId } = await params;

  return (
    <Suspense fallback={null}>
      <Dashboard userId={userId}/>
    </Suspense>
  );
}