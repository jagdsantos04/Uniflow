import PageTaskByDate from "@/components/PageTaskByDate";
import { Suspense } from "react";

export default async function Page({
  params,
}: {
  params: Promise<{ date: string, userId: string }>
}) {
  const { date, userId } = await params;

  return (
    <Suspense fallback={null}>
      <PageTaskByDate date={date} userId={userId}/>
    </Suspense>
  );
}