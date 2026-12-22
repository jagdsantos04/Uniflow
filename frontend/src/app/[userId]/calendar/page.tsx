import { CalendarSheet } from "@/components/CalendarSheet"

export default async function CalendarModal({
  params,
}: {
  params: Promise<{ userId: string }>
}) {
  const { userId } = await params;

  return (
    <CalendarSheet
      open={true}
      userId={userId}
    />
  )
}