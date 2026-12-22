import { CalendarSheet } from "@/components/CalendarSheet"
import { NotificationSheet } from "@/components/NotificationSheet";

export default async function CalendarModal({
  params,
}: {
  params: Promise<{ userId: string }>
}) {
  const { userId } = await params;

  return (
    <NotificationSheet
      open={true}
      userId={userId}
    />
  )
}