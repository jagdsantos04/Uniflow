import WeekCalendarPage from "@/components/WeekCalendarPage";

export default async function CalendarModal({
  params,
}: {
  params: Promise<{ userId: string, date: string }>
}) {
  const { userId, date } = await params;

  return (
    <WeekCalendarPage
      userId={userId}
      date={date}
    />
  )
}