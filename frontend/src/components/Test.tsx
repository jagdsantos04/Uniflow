// "use client";

// import type { Test as TestType } from "@/types/test";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { useTasks } from "@/context/TasksContext";

// interface TestProps {
//   test: TestType;
//   userId: string;
// }

// export default function Test({ test, userId }: TestProps) {
//   const { getUnitById } = useTasks();

//   const unit = getUnitById(test.subject, userId);

//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle>{test.title}</CardTitle>
//       </CardHeader>

//       <CardContent>
//         {unit && <p>{unit.title}</p>}

//         <p className="text-sm text-muted-foreground">
//           Data: {test.date}
//         </p>
//       </CardContent>
//     </Card>
//   );
// }

"use client";

import {
  BellRing,
  BookOpen,
  CalendarDays,
  Clock3,
  Pen,
  Trash2,
} from "lucide-react";

import { Badge } from "./ui/badge";
import { useTasks } from "@/context/TasksContext";
import type { Test as TestType } from "@/types/test";
import type { Notification as NotificationType } from "@/types/notification";
import { useRouter } from "next/navigation";
import { toast } from "./ui/toast";
import { useState } from "react";

interface TestProps {
  test: TestType;
  userId: string;
}

function formatDate(date: string) {
  return new Date(date + "T12:00:00").toLocaleDateString("pt-PT", {
    day: "numeric",
    month: "short",
  });
}

export default function Test({ test, userId }: TestProps) {
  const { getUnitById, updateTest, addNotification, notifications } = useTasks();

  const unit = getUnitById(test.subject, userId);

  const router = useRouter();

  const [bellEnabled, setBellEnabled] = useState(test.isNotification.bell)

  // function toggleTask(id: string) {
  //   completeTask(id);
  // }



  return (
    <div className="cursor-pointer border-b border-slate-200 py-4 transition hover:bg-slate-50"
      onClick={() => router.push(`/${userId}/gettask/${test.id}`)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* Informação do teste */}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-slate-800">
              {test.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" />
              {unit?.title ?? "Unidade curricular não encontrada"}
            </span>

            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {formatDate(test.date)}
            </span>

            <span className="flex items-center gap-1.5">
              <Clock3 className="h-4 w-4" />
              {test.startTime} - {test.endTime}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <button
            aria-label="Editar tarefa"
            className="rounded-lg p-2 text-blue-400 hover:bg-blue-100 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/${userId}/updatetask/${test.id}`);
            }}
          >
            <Pen className="h-5 w-5" />
          </button>

          <button
            aria-label="Eliminar tarefa"
            className="rounded-lg p-2 text-red-400 hover:bg-red-100 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/${userId}/deletetask/${test.id}`);
            }}
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}