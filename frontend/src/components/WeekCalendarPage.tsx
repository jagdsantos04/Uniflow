
"use client"

import { useMemo } from "react"
import { useParams, useRouter } from "next/navigation"

import {
  addDays,
  addWeeks,
  endOfWeek,
  format,
  isSameDay,
  isValid,
  parse,
  parseISO,
  startOfWeek,
} from "date-fns"

import { pt } from "date-fns/locale"

import {
  ChevronLeft,
  ChevronRight,
  Flag,
  AlertTriangle,
  Flame
} from "lucide-react"

import { useTasks } from "@/context/TasksContext"
import { Badge } from "./ui/badge"
import { Task as taskType } from "@/types/task";
import { Classroom as classroomType } from "@/types/classroom";
import { Test as testType } from "@/types/test";
import { Work as workType } from "@/types/work";
import { Progress } from "./ui/progress"


// Configuração do horário
const START_HOUR = 0
const END_HOUR = 24
const HOUR_HEIGHT = 64

const priorityStyles = {
  "Muito urgente": "bg-red-50 text-red-700 border-red-100",
  "Urgente": "bg-amber-50 text-amber-700 border-amber-100",
  "Pouco urgente": "bg-emerald-50 text-emerald-700 border-emerald-100",
};

export default function WeekCalendarPage({ userId, date }: { userId: string, date: string }) {

  const router = useRouter()

  const { tasks, works, classrooms, tests, c_units } = useTasks()

  // Converter data da rota
  const selectedDate = parse(
    date,
    "dd-MM-yyyy",
    new Date()
  )

  const validDate = isValid(selectedDate)

  // Calcular início e fim da semana
  const weekStart = startOfWeek(
    validDate ? selectedDate : new Date(),
    { weekStartsOn: 1 }
  )

  const weekEnd = endOfWeek(weekStart, {
    weekStartsOn: 1,
  })

  // Dias da semana
  const weekDays = Array.from(
    { length: 7 },
    (_, index) => addDays(weekStart, index)
  )

  // Horas apresentadas
  const hours = Array.from(
    { length: END_HOUR - START_HOUR },
    (_, index) => START_HOUR + index
  )

  // Obter unidade curricular
  function getUnit(subjectId: string) {
    return c_units.find(
      (unit) => unit.id === subjectId
    )
  }

  // Converter HH:mm para minutos
  function timeToMinutes(time: string) {
    const [hour, minute] = time.split(":").map(Number)

    return hour * 60 + minute
  }

  // Obter tarefas de um dia
  function getTasksForDay(day: Date) {

    const recurringClassrooms = getClassroomOccurrences(
      classrooms,
      weekStart,
      weekEnd
    );

    return [
      ...tasks.filter((task) => {
        const date = parseISO(task.date);
        return isValid(date) && isSameDay(date, day);
      }),

      ...works.filter((work) => {
        const date = parseISO(work.date);
        return isValid(date) && isSameDay(date, day);
      }),

      ...tests.filter((test) => {
        const date = parseISO(test.date);
        return isValid(date) && isSameDay(date, day);
      }),

      ...recurringClassrooms.filter((classroom) => {
        const date = parseISO(classroom.date);
        return isValid(date) && isSameDay(date, day);
      }),
    ];
  }

  const getEvents = () => {
    return [
      ...tasks,
      ...works
    ];
  }

  // Calcular posição e altura da tarefa
  function getTaskStyle(task: any) {

    const start = timeToMinutes(task.startTime)
    const end = timeToMinutes(task.endTime)

    const top =
      ((start - START_HOUR * 60) / 60) * HOUR_HEIGHT

    const height =
      ((end - start) / 60) * HOUR_HEIGHT

    return {
      top: `${top}px`,
      height: `${Math.max(height, 24)}px`,
    }
  }

  // Navegação entre semanas
  // function navigateWeek(amount: number) {

  //   const newWeek = addWeeks(weekStart, amount)

  //   router.push(
  //     `/${userId}/calendar/week/${format(
  //       newWeek,
  //       "dd-MM-yyyy"
  //     )}`
  //   )
  // }

  function navigateWeek(amount: number) {
  const newWeek = addWeeks(weekStart, amount)

  window.location.href =
    `/${userId}/calendar/week/${format(newWeek, "dd-MM-yyyy")}`
}

  // Voltar ao calendário mensal
  function handleBack() {
    router.push(`/${userId}/calendar`)
  }

  // Título da semana
  const weekTitle = `${format(weekStart, "d MMMM", {
    locale: pt,
  })} - ${format(weekEnd, "d MMMM yyyy", {
    locale: pt,
  })}`

  if (!validDate) {
    return <div className="p-6">Data inválida.</div>
  }

  function hasPriority(
    task: taskType | workType | testType | classroomType
  ): task is taskType | workType {
    return "priority" in task
  }

  function getClassroomOccurrences(
    classrooms: classroomType[],
    weekStart: Date,
    weekEnd: Date
  ): classroomType[] {

    const occurrences: classroomType[] = [];

    classrooms.forEach((classroom) => {

      const originalDate = parseISO(classroom.date);

      if (!isValid(originalDate)) return;

      const recurrence = classroom.recurrence;

      // Aula sem repetição
      if (!recurrence) {
        if (
          originalDate >= weekStart &&
          originalDate <= weekEnd
        ) {
          occurrences.push(classroom);
        }

        return;
      }

      const daysOfWeek = recurrence.daysOfWeek ?? [
        originalDate.getDay(),
      ];

      const endDate = recurrence.endDate
        ? parseISO(recurrence.endDate)
        : null;

      // Percorrer os dias da semana apresentada
      for (
        let currentDate = new Date(weekStart);
        currentDate <= weekEnd;
        currentDate = addDays(currentDate, 1)
      ) {

        if (currentDate < originalDate) continue;

        if (endDate && currentDate > endDate) continue;

        let matches = false;

        switch (recurrence.frequency) {

          case "daily":
            matches = true;
            break;

          case "weekly":
            matches = daysOfWeek.includes(currentDate.getDay());
            break;

          case "monthly":
            matches =
              currentDate.getDate() === originalDate.getDate();
            break;
        }

        if (!matches) continue;

        occurrences.push({
          ...classroom,
          date: format(currentDate, "yyyy-MM-dd"),
        });
      }
    });

    return occurrences;
  }


  return (
    <main className="mx-auto max-w-[1600px] space-y-6 p-6">

      {/* Cabeçalho */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <button
            onClick={handleBack}
            className="cursor-pointer mb-3 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft size={16} />
            Voltar ao calendário
          </button>

          <h1 className="text-2xl font-bold capitalize">
            {weekTitle}
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Horário semanal das tuas tarefas.
          </p>
        </div>
        <div className="flex items-center gap-2">

          <button
            onClick={() => navigateWeek(-1)}
            className="rounded-md border p-2 hover:bg-accent cursor-pointer"
            aria-label="Semana anterior"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={() => navigateWeek(1)}
            className="rounded-md border p-2 hover:bg-accent cursor-pointer"
            aria-label="Próxima semana"
          >
            <ChevronRight size={18} />
          </button>

          <button
            onClick={() => router.push(
              `/${userId}/calendar/week/${format(
                new Date(),
                "dd-MM-yyyy"
              )}`
            )}
            className="rounded-md border px-3 py-2 text-sm hover:bg-accent cursor-pointer"
          >
            Hoje
          </button>

        </div>

      </div>


      {/* Calendário semanal */}
      <div className="overflow-x-auto rounded-xl border">

        <div className="flex items-center justify-center gap-2 p-4">
          <div className="flex items-center justify-center gap-2">
            <Badge className={`border ml-1 px-1 py-0 text-[11px] leading-3 ${priorityStyles["Pouco urgente"]}`}>
              <Flag />
            </Badge>
            <p>Pouco urgente</p>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Badge className={`border ml-1 px-1 py-0 text-[11px] leading-3 ${priorityStyles["Urgente"]}`}>
              <AlertTriangle />
            </Badge>
            <p>Urgente</p>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Badge className={`border ml-1 px-1 py-0 text-[11px] leading-3 ${priorityStyles["Muito urgente"]}`}>
              <Flame />
            </Badge>
            <p>Muito urgente</p>
          </div>
        </div>

        <div className="min-w-[900px]">
          {/* <div className="flex items-center justify-center gap-2">
            <div className="flex items-center justify-center gap-2">
              <Badge className={`border ml-1 px-1 py-0 text-[11px] leading-3 ${priorityStyles["Pouco urgente"]}`}>
                <Flag />
              </Badge>
              <p>Pouco urgente</p>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Badge className={`border ml-1 px-1 py-0 text-[11px] leading-3 ${priorityStyles["Urgente"]}`}>
                <AlertTriangle />
              </Badge>
              <p>Urgente</p>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Badge className={`border ml-1 px-1 py-0 text-[11px] leading-3 ${priorityStyles["Muito urgente"]}`}>
                <Flame />
              </Badge>
              <p>Muito urgente</p>
            </div>
          </div> */}

          {/* Cabeçalho dos dias */}
          <div
            className="grid border-b bg-background"
            style={{
              gridTemplateColumns: "65px repeat(7, minmax(0, 1fr))",
            }}
          >

            {/* Espaço das horas */}
            <div className="border-r" />

            {weekDays.map((day) => {

              const today = isSameDay(day, new Date())

              return (
                <div
                  key={day.toISOString()}
                  className="flex flex-col items-center justify-center border-r py-3 last:border-r-0"
                >
                  <span className="text-xs font-medium uppercase text-muted-foreground">
                    {format(day, "EEE", { locale: pt })}
                  </span>

                  <span
                    className={`mt-1 flex size-9 items-center justify-center rounded-full text-sm font-semibold ${today
                      ? "bg-teal-700 text-white"
                      : ""
                      }`}
                  >
                    {format(day, "d")}
                  </span>

                </div>
              )
            })}

          </div>


          {/* Grelha de horas */}
          <div
            className="grid"
            style={{
              gridTemplateColumns: "65px repeat(7, minmax(0, 1fr))",
            }}
          >

            {/* Coluna das horas */}
            <div className="border-r">

              {hours.map((hour) => (

                <div
                  key={hour}
                  className="relative border-b"
                  style={{
                    height: `${HOUR_HEIGHT}px`,
                  }}
                >

                  <span className="absolute -top-2 right-2 text-xs text-muted-foreground">
                    {`${String(hour).padStart(2, "0")}:00`}
                  </span>

                </div>

              ))}

            </div>


            {/* Colunas dos dias */}
            {weekDays.map((day) => {

              const dayTasks = getTasksForDay(day)

              return (

                <div
                  key={day.toISOString()}
                  className="relative border-r last:border-r-0"
                  style={{
                    height: `${hours.length * HOUR_HEIGHT}px`,
                  }}
                >

                  {/* Linhas horizontais */}
                  {hours.map((hour) => (

                    <div
                      key={hour}
                      className="absolute w-full border-b"
                      style={{
                        top: `${(hour - START_HOUR) * HOUR_HEIGHT}px`,
                        height: `${HOUR_HEIGHT}px`,
                      }}
                    />

                  ))}


                  {/* Tarefas */}
                  {dayTasks.map((task) => {

                    const unit = getUnit(task.subject)

                    const style = getTaskStyle(task)
                    console.log(task)
                    return (

                      <div
                        key={`${task.id}-${task.date}`}
                        className="cursor-pointer absolute left-1 right-1 z-10 overflow-hidden rounded-md border-l-4 p-1.5 text-xs shadow-sm"
                        style={{
                          ...style,
                          backgroundColor: unit?.color
                            ? `${unit.color}25`
                            : "#e2e8f0",
                          borderLeftColor: unit?.color ?? "#94a3b8",
                        }}
                        onClick={() => router.push(`/${userId}/gettask/week/${task.id}`)}
                      >

                        <p className="truncate font-semibold">
                          {task.title}
                        </p>

                        <p className="truncate text-[10px] text-muted-foreground">
                          {task.startTime} - {task.endTime}
                        </p>
                        <div className="flex items-center gap-1">
                          {unit && (
                            <p className="truncate text-[10px] text-muted-foreground">
                              {unit.title}
                            </p>
                          )}
                          {(task.type === "task" || task.type === "work") && (
                            <p>
                              -
                            </p>
                          )}

                          {(task.type === "task" || task.type === "work") && (
                            <>
                              <Badge className={`border ml-1 px-1 py-0 text-[11px] leading-3 ${priorityStyles[task.priority]}`}>
                                {task.priority === "Pouco urgente" ? (
                                  <Flag />
                                ) : task.priority === "Urgente" ? (
                                  <AlertTriangle />
                                ) : (
                                  <Flame />
                                )}
                              </Badge>
                            </>
                          )}
                        </div>

                      </div>

                    )
                  })}

                </div>

              )
            })}

          </div>

        </div>

      </div>

    </main>
  )
}
