// "use client";

// import type { Classroom as ClassroomType } from "@/types/classroom";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { useTasks } from "@/context/TasksContext";

// interface ClassroomProps {
//   classroom: ClassroomType;
//   userId: string;
// }

// export default function Classroom({ classroom, userId }: ClassroomProps) {
//   const { getUnitById } = useTasks();

//   const unit = getUnitById(classroom.subject, userId);

//   return (
//     <Card>
//       <CardHeader>
//         <div className="flex items-center justify-between">
//           <CardTitle>{classroom.title}</CardTitle>

//           <Badge variant={classroom.repeat ? "default" : "secondary"}>
//             {classroom.repeat ? "Recorrente" : "Única"}
//           </Badge>
//         </div>
//       </CardHeader>

//       <CardContent className="space-y-2">
//         {unit && <p>{unit.title}</p>}

//         <p>{classroom.description}</p>

//         <p className="text-sm text-muted-foreground">
//           Data: {classroom.date}
//         </p>

//         {classroom.repeat && (
//           <p className="text-sm text-muted-foreground">
//             Dias: {classroom.days}
//           </p>
//         )}
//       </CardContent>
//     </Card>
//   );
// }

"use client";

import {
  BookOpen,
  CalendarDays,
  Clock3,
  Pen,
  Repeat,
  Trash2,
} from "lucide-react";

import { Badge } from "./ui/badge";
import { useTasks } from "@/context/TasksContext";
import type { Classroom as ClassroomType } from "@/types/classroom";
import { useRouter } from "next/navigation";

interface ClassroomProps {
  classroom: ClassroomType;
  userId: string;
}

function formatDate(date: string) {
  return new Date(date + "T12:00:00").toLocaleDateString("pt-PT", {
    day: "numeric",
    month: "short",
  });
}

export default function Classroom({ classroom, userId }: ClassroomProps) {
  const { getUnitById } = useTasks();

  const unit = getUnitById(classroom.subject, userId);

  const router = useRouter();

  return (
    <div className="cursor-pointer border-b border-slate-200 py-4 transition hover:bg-slate-50"
      onClick={() => router.push(`/${userId}/gettask/${classroom.id}`)}>
      <div className="flex items-center justify-between gap-4 sm:flex-row sm:items-center">
        {/* Informação da aula */}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-slate-800">
              {classroom.title}
            </h3>

            <Badge
              className={`border-0 ${classroom.recurrence?.enabled
                ? "bg-teal-50 text-teal-700"
                : "bg-slate-100 text-slate-600"
                }`}
            >
              {classroom.recurrence?.enabled ? "Recorrente" : "Única"}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" />
              {unit?.title ?? "Unidade curricular não encontrada"}
            </span>

            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {formatDate(classroom.date)}
            </span>

            <span className="flex items-center gap-1.5">
              <Clock3 className="h-4 w-4" />
              {classroom.startTime} - {classroom.endTime}
            </span>

            {classroom.recurrence?.enabled && (
              <span className="flex items-center gap-1.5">
                <Repeat className="h-4 w-4" />
                {classroom.days}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 sm:justify-end">

          <button
            aria-label="Editar tarefa"
            className="rounded-lg p-2 text-blue-400 hover:bg-blue-100 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/${userId}/updatetask/${classroom.id}`);
            }}
          >
            <Pen className="h-5 w-5" />
          </button>

          <button
            aria-label="Eliminar tarefa"
            className="rounded-lg p-2 text-red-400 hover:bg-red-100 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/${userId}/deletetask/${classroom.id}`);
            }}
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}