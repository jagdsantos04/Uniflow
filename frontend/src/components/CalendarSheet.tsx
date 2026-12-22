
// "use client"

// import { CSSProperties, useEffect, useState } from "react"
// import { format, parseISO } from "date-fns"
// import { pt } from "date-fns/locale"
// import { useRouter, useSearchParams } from "next/navigation"

// import {
//   Sheet,
//   SheetContent,
//   SheetDescription,
//   SheetHeader,
//   SheetTitle,
// } from "@/components/ui/sheet"

// import { Calendar } from "@/components/ui/calendar"
// import { useTasks } from "@/context/TasksContext"

// interface CalendarSheetProps {
//   open: boolean
//   userId: string
// }

// export function CalendarSheet({
//   open,
//   userId
// }: CalendarSheetProps) {
//   const [selectedDate, setSelectedDate] = useState<Date>()

//   const { tasks, c_units, setSelectedCalendarDate } = useTasks()
//   const router = useRouter()

//   const [colorIndex, setColorIndex] = useState(0)

//   // Altera a cor a cada 2 segundos
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setColorIndex((previous) => previous + 1)
//     }, 2000)

//     return () => clearInterval(interval)
//   }, [])

//   // Obtém as UCs que têm tarefas numa determinada data
//   function getUnitsForDate(date: Date) {
//     const dateKey = format(date, "yyyy-MM-dd")

//     const unitIds = [
//       ...new Set(
//         tasks
//           .filter(
//             (task) =>
//               format(parseISO(task.date), "yyyy-MM-dd") === dateKey
//           )
//           .map((task) => task.subject)
//       ),
//     ]

//     return unitIds
//       .map((id) => c_units.find((unit) => unit.id === id))
//       .filter((unit) => unit !== undefined)
//   }

//   // Cria um modificador para cada UC
//   const eventModifiers = Object.fromEntries(
//     c_units.map((unit) => [
//       `unit_${unit.id}`,
//       (date: Date) => {
//         const units = getUnitsForDate(date)

//         if (units.length === 0) return false

//         const activeUnit = units[colorIndex % units.length]

//         return activeUnit.id === unit.id
//       },
//     ])
//   )

//   // Define a cor da bolinha de cada UC
//   const eventModifiersStyles = Object.fromEntries(
//     c_units.map((unit) => [
//       `unit_${unit.id}`,
//       {
//         "--event-color": unit.color,
//       } as CSSProperties,
//     ])
//   )

//   const eventModifiersClassNames = Object.fromEntries(
//     c_units.map((unit) => [
//       `unit_${unit.id}`,
//       `
//       relative
//       after:content-['']
//       after:absolute
//       after:bottom-1
//       after:left-1/2
//       after:-translate-x-1/2
//       after:size-1.5
//       after:rounded-full
//       after:bg-[var(--event-color)]
//     `,
//     ])
//   )


//   function handleDateSelect(date: Date | undefined) {

//     const dateInString = date ? format(
//       date,
//       "dd-MM-yyyy",
//       { locale: pt }
//     ) : undefined


//     router.replace(`/${userId}/calendar/${dateInString}`)

//   }

//   return (
//     <Sheet
//       open={open}
//       onOpenChange={(isOpen) => {
//         if (!isOpen) {router.back()}
//       }}
//     >
//       <SheetContent side="right" className="w-full sm:max-w-md">
//         <SheetHeader>
//           <SheetTitle>Calendário</SheetTitle>
//           <SheetDescription>
//             Seleciona um dia para consultar as tuas tarefas.
//           </SheetDescription>
//         </SheetHeader>

//         <div className="flex flex-col items-center gap-6 px-4">
//           <Calendar
//             mode="single"
//             selected={selectedDate}
//             onSelect={handleDateSelect}
//             locale={pt}
//             className="w-full rounded-md border"
//             modifiers={eventModifiers}
//             modifiersClassNames={eventModifiersClassNames}
//             modifiersStyles={eventModifiersStyles}
//           />

//           {selectedDate && (
//             <div className="w-full rounded-lg border p-4">
//               <p className="text-sm text-muted-foreground">
//                 Dia selecionado
//               </p>

//               <p className="mt-1 font-medium capitalize">
//                 {format(
//                   selectedDate,
//                   "EEEE, d 'de' MMMM 'de' yyyy",
//                   { locale: pt }
//                 )}
//               </p>
//             </div>
//           )}
//         </div>
//       </SheetContent>
//     </Sheet>
//   )
// }


"use client"

import { CSSProperties, useEffect, useState } from "react"
import {
  format,
  parseISO,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachWeekOfInterval,
  addMonths,
} from "date-fns"
import { pt } from "date-fns/locale"
import { useRouter } from "next/navigation"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

import { Calendar } from "@/components/ui/calendar"
import { useTasks } from "@/context/TasksContext"

interface CalendarSheetProps {
  open: boolean
  userId: string
}

export function CalendarSheet({
  open,
  userId,
}: CalendarSheetProps) {
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const { tasks, c_units, works, tests, classrooms} = useTasks()
  const router = useRouter()

  const [colorIndex, setColorIndex] = useState(0)

  // Altera a cor a cada 2 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setColorIndex((previous) => previous + 1)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  // Obtém as UCs que têm tarefas numa determinada data
  function getUnitsForDate(date: Date) {
    const dateKey = format(date, "yyyy-MM-dd")

    const unitIds = [
      ...new Set(
        tasks
          .filter(
            (task) =>
              format(parseISO(task.date), "yyyy-MM-dd") === dateKey
          )
          .map((task) => task.subject)
      ),
      ...new Set(
        works
          .filter(
            (work) =>
              format(parseISO(work.date), "yyyy-MM-dd") === dateKey
          )
          .map((work) => work.subject)
      ),
      ...new Set(
        tests
          .filter(
            (test) =>
              format(parseISO(test.date), "yyyy-MM-dd") === dateKey
          )
          .map((test) => test.subject)
      ),
      ...new Set(
       classrooms
          .filter(
            (classroom) =>
              format(parseISO(classroom.date), "yyyy-MM-dd") === dateKey
          )
          .map((classroom) => classroom.subject)
      ),
    ]

    return unitIds
      .map((id) => c_units.find((unit) => unit.id === id))
      .filter((unit) => unit !== undefined)
  }

  // Cria um modificador para cada UC
  const eventModifiers = Object.fromEntries(
    c_units.map((unit) => [
      `unit_${unit.id}`,
      (date: Date) => {
        const units = getUnitsForDate(date)

        if (units.length === 0) return false

        const activeUnit = units[colorIndex % units.length]

        return activeUnit.id === unit.id
      },
    ])
  )

  // Define a cor da bolinha de cada UC
  const eventModifiersStyles = Object.fromEntries(
    c_units.map((unit) => [
      `unit_${unit.id}`,
      {
        "--event-color": unit.color,
      } as CSSProperties,
    ])
  )

  const eventModifiersClassNames = Object.fromEntries(
    c_units.map((unit) => [
      `unit_${unit.id}`,
      `
        relative
        after:content-['']
        after:absolute
        after:bottom-1
        after:left-1/2
        after:-translate-x-1/2
        after:size-1.5
        after:rounded-full
        after:bg-[var(--event-color)]
      `,
    ])
  )

  // Selecionar um dia
  function handleDateSelect(date: Date | undefined) {
    setSelectedDate(date)

    if (!date) return

    const dateInString = format(date, "dd-MM-yyyy")

    router.replace(`/${userId}/calendar/${dateInString}`)
  }

  // Semanas do mês atual
  const weeks = eachWeekOfInterval(
    {
      start: startOfMonth(currentMonth),
      end: endOfMonth(currentMonth),
    },
    {
      weekStartsOn: 1,
    }
  )

  // Navegar para uma semana
  function handleWeekSelect(weekStart: Date) {
    const dateInString = format(weekStart, "dd-MM-yyyy")

    router.push(
      `/${userId}/calendar/week/${dateInString}`
    )
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) router.back()
      }}
    >
      <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Calendário</SheetTitle>
          <SheetDescription>
            Seleciona um dia ou uma semana para consultar as tuas tarefas.
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col items-center gap-6 px-4">

          {/* Calendário */}
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={handleDateSelect}
            month={currentMonth}
            onMonthChange={setCurrentMonth}
            locale={pt}
            className="w-full rounded-md border"
            modifiers={eventModifiers}
            modifiersClassNames={eventModifiersClassNames}
            modifiersStyles={eventModifiersStyles}
          />

          {/* Semanas do mês */}
          <div className="w-full space-y-3">
            <h3 className="text-sm font-semibold">
              Semanas de {format(currentMonth, "MMMM yyyy", { locale: pt })}
            </h3>

            {weeks.map((weekStart, index) => {
              const weekEnd = endOfWeek(weekStart, {
                weekStartsOn: 1,
              })

              return (
                <button
                  key={weekStart.toISOString()}
                  onClick={() => handleWeekSelect(weekStart)}
                  className= "cursor-pointer w-full flex items-center justify-between rounded-md border p-3 text-sm hover:bg-accent transition-colors"
                >
                  <span className="font-medium">
                    Semana {index + 1}
                  </span>

                  <span className="text-muted-foreground">
                    {format(weekStart, "d MMM", { locale: pt })}
                    {" - "}
                    {format(weekEnd, "d MMM", { locale: pt })}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Dia selecionado */}
          {selectedDate && (
            <div className="w-full rounded-lg border p-4">
              <p className="text-sm text-muted-foreground">
                Dia selecionado
              </p>

              <p className="mt-1 font-medium capitalize">
                {format(
                  selectedDate,
                  "EEEE, d 'de' MMMM 'de' yyyy",
                  { locale: pt }
                )}
              </p>
            </div>
          )}

        </div>
      </SheetContent>
    </Sheet>
  )
}