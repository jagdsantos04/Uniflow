// // "use client";

// // import type { Work as WorkType } from "@/types/work";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { Badge } from "@/components/ui/badge";
// // import { useTasks } from "@/context/TasksContext";

// // interface WorkProps {
// //   work: WorkType;
// //   userId: string;
// // }

// // export default function Work({ work, userId }: WorkProps) {
// //   const { getUnitById, getTaskByIdWork } = useTasks();

// //   const unit = getUnitById(work.subject, userId);
// //   const tasks = getTaskByIdWork(work.id, userId)

// //   return (
// //     <Card>
// //       <CardHeader>
// //         <div className="flex items-center justify-between">
// //           <CardTitle>{work.title}</CardTitle>
// //           <Badge>{work.status}</Badge>
// //         </div>
// //       </CardHeader>

// //       <CardContent className="space-y-2">
// //         {unit && <p>{unit.title}</p>}

// //         <p>{work.description}</p>

// //         <div className="flex justify-between text-sm text-muted-foreground">
// //           <span>Data: {work.date}</span>
// //           <span>Prioridade: {work.priority}</span>
// //         </div>

// //         <p className="text-sm">
// //           Tarefas associadas: {tasks.length}
// //         </p>
// //       </CardContent>
// //     </Card>
// //   );
// // }

// "use client";

// import {
//   BookOpen,
//   CalendarDays,
//   Clock3,
//   CheckCircle2,
//   Circle,
//   ListChecks,
//   Trash2,
//   Pen,
//   BellRing,
//   ArrowLeftRight,
// } from "lucide-react";

// import { Badge } from "./ui/badge";
// import { useTasks } from "@/context/TasksContext";
// import type { Work as WorkType } from "@/types/work";
// import { useRouter } from "next/navigation";
// import { useState } from "react";
// import { toast } from "./ui/toast";

// interface WorkProps {
//   work: WorkType;
//   userId: string;
// }

// const priorityStyles = {
//   "Muito urgente": "bg-red-50 text-red-700 border-red-100",
//   "Urgente": "bg-amber-50 text-amber-700 border-amber-100",
//   "Pouco urgente": "bg-emerald-50 text-emerald-700 border-emerald-100",
// };

// const statusStyles = {
//   Pendente: "bg-slate-100 text-slate-600",
//   "Em progresso": "bg-teal-50 text-teal-700",
//   Concluída: "bg-emerald-50 text-emerald-700",
// };

// function formatDate(date: string) {
//   return new Date(date + "T12:00:00").toLocaleDateString("pt-PT", {
//     day: "numeric",
//     month: "short",
//   });
// }

// export default function Work({ work, userId }: WorkProps) {
//   const { getUnitById, getTaskByIdWork, updateWork } = useTasks();

//   const unit = getUnitById(work.subject, userId);
//   const tasks = getTaskByIdWork(work.id, userId);

//   const [bellEnabled, setBellEnabled] = useState(work.isNotification.bell)

//   // function toggleTask(id: string) {
//   //   completeTask(id);
//   // }
//   const handleNotification = () => {
//     const newBellState = !bellEnabled;

//     setBellEnabled(newBellState);

//     updateWork(work.id, userId, {
//       isNotification: {
//         bell: newBellState,
//         daysBefore: work.isNotification.daysBefore
//       }
//     });

//     if (newBellState) {
//       const idT = toast.add({
//         title: "Notificação ativada",
//         description: `Se quiseres que esta notificação apareça na aba das 
//         notificações, tens de lhe atribuir quantos dias de antecedencia queres.
//         Para tal, clica na tarefa e vai a lembretes.`,
//         actionProps: {
//           // children: "Undo",
//           onClick() {
//             toast.close(idT)
//           },
//         },
//       })
//     } else {
//       const idT = toast.add({
//         title: "Notificação destivada",
//         description: `notificação removida`,
//         actionProps: {
//           // children: "Undo",
//           onClick() {
//             toast.close(idT)
//           },
//         },
//       })
//     }
//   };



//   // O trabalho só fica concluído quando todas as tarefas estiverem concluídas.
//   const allTasksCompleted =
//     tasks.length > 0 &&
//     tasks.every((task) => task.status === "Concluída");

//   const displayedStatus = allTasksCompleted
//     ? "Concluída"
//     : work.status === "Concluída"
//       ? "Em progresso"
//       : work.status;

//   const completedTasks = tasks.filter(
//     (task) => task.status === "Concluída"
//   ).length;

//   const router = useRouter();

//   return (
//     <div className="border-b border-slate-200 py-4 transition hover:bg-slate-50"
//       onClick={() => router.push(`/${userId}/gettask/${work.id}`)}>
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
//         {/* Informação do trabalho */}
//         <div className="min-w-0 flex-1 space-y-2">
//           <div className="flex flex-wrap items-center gap-2">
//             <h3
//               className={`font-semibold ${displayedStatus === "Concluída"
//                 ? "text-slate-400 line-through"
//                 : "text-slate-800"
//                 }`}
//             >
//               {work.title}
//             </h3>

//             <Badge
//               className={`border-0 ${statusStyles[displayedStatus]}`}
//             >
//               {displayedStatus}
//             </Badge>
//           </div>

//           <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
//             <span className="flex items-center gap-1.5">
//               <BookOpen className="h-4 w-4" />
//               {unit?.title ?? "Unidade curricular não encontrada"}
//             </span>

//             <span className="flex items-center gap-1.5">
//               <CalendarDays className="h-4 w-4" />
//               {formatDate(work.date)}
//             </span>

//             <span className="flex items-center gap-1.5">
//               <Clock3 className="h-4 w-4" />
//               {work.startTime} - {work.endTime}
//             </span>
//           </div>

//           {/* {work.description && (
//             <p className="text-sm text-slate-500">
//               {work.description}
//             </p>
//           )} */}

//           <div className="flex flex-wrap items-center gap-3 pt-1">
//             <span className="flex items-center gap-1.5 text-xs text-slate-500">
//               <ListChecks className="h-4 w-4" />
//               {completedTasks}/{tasks.length} tarefas concluídas
//             </span>

//             <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
//               <div
//                 className="h-full rounded-full bg-teal-500 transition-all"
//                 style={{
//                   width: `${tasks.length > 0
//                     ? (completedTasks / tasks.length) * 100
//                     : 0
//                     }%`,
//                 }}
//               />
//             </div>
//           </div>
//         </div>

//         {/* Prioridade */}
//         <div className="flex items-center gap-3 sm:justify-end">
//           <div className="flex items-center justify-center gap-1 sm:justify-end ">
//             <BellRing className="size-4" />
//             <button
//               type="button"
//               role="switch"
//               aria-checked={bellEnabled}
//               aria-label="Ativar ou desativar lembrete"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 handleNotification();
//               }}
//               className={`relative h-5 w-9 cursor-pointer rounded-full transition-colors ${bellEnabled ? "bg-blue-600" : "bg-slate-300"
//                 }`}
//             >
//               <span
//                 className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${bellEnabled ? "translate-x-0" : "-translate-x-4"
//                   }`}
//               />
//             </button>
//           </div>
//           <Badge
//             className={`border ${priorityStyles[work.priority]}`}
//           >
//             {work.priority}
//           </Badge>

//           <button
//             aria-label="Editar tarefa"
//             className="rounded-lg p-2 text-blue-400 hover:bg-blue-100 cursor-pointer"
//             onClick={(e) => {
//               e.stopPropagation();
//               router.push(`/${userId}/updatetask/${work.id}`);
//             }}
//           >
//             <Pen className="h-5 w-5" />
//           </button>

//           <button
//             aria-label="Eliminar tarefa"
//             className="rounded-lg p-2 text-red-400 hover:bg-red-100 cursor-pointer"
//             onClick={(e) => {
//               e.stopPropagation();
//               router.push(`/${userId}/deletetask/${work.id}`);
//             }}
//           >
//             <Trash2 className="h-5 w-5" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import {
  BookOpen,
  CalendarDays,
  Clock3,
  CheckCircle2,
  ListChecks,
  Trash2,
  Pen,
  BellRing,
} from "lucide-react";

import { Badge } from "./ui/badge";
import { useTasks } from "@/context/TasksContext";
import type { Work as WorkType } from "@/types/work";
import type { Notification as NotificationType } from "@/types/notification";
import { useRouter } from "next/navigation";
import { toast } from "./ui/toast";
import { useEffect, useState } from "react";
import { Status } from "@/types/status";
import { id } from "date-fns/locale";

interface WorkProps {
  work: WorkType;
  userId: string;
}

const priorityStyles = {
  "Muito urgente": "bg-red-50 text-red-700 border-red-100",
  "Urgente": "bg-amber-50 text-amber-700 border-amber-100",
  "Pouco urgente": "bg-emerald-50 text-emerald-700 border-emerald-100",
};

const statusStyles = {
  Pendente: "bg-slate-100 text-slate-600",
  "Em progresso": "bg-teal-50 text-teal-700",
  Concluída: "bg-emerald-50 text-emerald-700",
};

function formatDate(date: string) {
  return new Date(date + "T12:00:00").toLocaleDateString("pt-PT", {
    day: "numeric",
    month: "short",
  });
}

export default function Work({ work, userId }: WorkProps) {
  const { getUnitById, getTaskByIdWork, updateWork, addNotification, notifications } = useTasks();

  const router = useRouter();

  const unit = getUnitById(work.subject, userId);
  const tasks = getTaskByIdWork(work.id, userId);

  // O valor vem diretamente do Context
  const bellEnabled = work.isNotification.bell;

  const displayedStatus = work.status;

  // const displayedStatus: WorkType["status"] =
  //   tasks.length === 0
  //     ? "Pendente"
  //     : tasks.every((task) => task.status === "Concluída")
  //       ? "Concluída"
  //       : "Em progresso";

  // Ativar/desativar notificação
  const handleNotification = () => {
    const newBellState = !work.isNotification.bell;

    updateWork(work.id, userId, {
      isNotification: {
        bell: newBellState,
        daysBefore: work.isNotification.daysBefore,
      },
    });

    // if (newBellState) {
    //   toast.add({
    //     title: "Notificação ativada",
    //     description: `Se quiseres que esta notificação apareça na aba das notificações, tens de lhe atribuir quantos dias de antecedência queres. Para tal, clica no trabalho e vai a lembretes.`,
    //   });
    // } else {
    //   toast.add({
    //     title: "Notificação desativada",
    //     description: "Notificação removida.",
    //   });
    // }

    if (newBellState) {
      const idT = toast.add({
        title: "Notificação ativada",
        description: `Se quiseres atribuir quantos dias de antecedencia queres receber a notificação
        , clica na tarefa e vai a lembretes.`,
        actionProps: {
          // children: "Undo",
          onClick() {
            toast.close(idT)
          },
        },
      })
    } else {
      const idT = toast.add({
        title: "Notificação destivada",
        description: `notificação removida`,
        actionProps: {
          // children: "Undo",
          onClick() {
            toast.close(idT)
          },
        },
      })
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (!work.isNotification.bell) return

    const taskDate = new Date(`${work.date}T00:00:00`)

    const notificationDate = new Date(taskDate)

    notificationDate.setDate(
      taskDate.getDate() - work.isNotification.daysBefore
    )

    notificationDate.setHours(0, 0, 0, 0)

    // Diferença em dias entre hoje e a data da tarefa
    const diffTime = taskDate.getTime() - today.getTime()
    const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    // Verificar se chegou a data do lembrete
    if (notificationDate.getTime() <= today.getTime()) {
      const notification: Omit<
        NotificationType,
        "id" | "createdAt" | "read"
      > = {
        userId: work.userId,
        title: `Lembrete de Tarefa: ${work.title}`,
        message: `O teste "${work.title}" está programada para ${work.date}. ${daysLeft === 0
          ? "É hoje!"
          : daysLeft === 1
            ? "Falta 1 dia para a data da tarefa."
            : daysLeft > 1
              ? `Faltam ${daysLeft} dias para a data da tarefa.`
              : "A data da tarefa já passou."
          }`,
        taskId: work.id,
      }


     const alreadyExists = notifications.some(
            (n) =>
              n.userId === work.userId &&
              n.taskId === work.id
          )
          console.log(alreadyExists)

          if (!alreadyExists) {
            addNotification(notification)
          }
    }
  };

  const handleNotification1 = () => {
  const newBellState = !work.isNotification.bell;

  updateWork(work.id, userId, {
    isNotification: {
      ...work.isNotification,
      bell: newBellState,
    },
  });

  toast.add({
    title: newBellState
      ? "Notificação ativada"
      : "Notificação desativada",
    description: newBellState
      ? "O lembrete foi ativado. Podes configurar a antecedência nos detalhes do trabalho."
      : "O lembrete foi desativado.",
  });
};



  // O trabalho só fica concluído quando todas as tarefas estiverem concluídas.
  // useEffect(() => {
  //   if (work.status !== displayedStatus) {
  //     updateWork(work.id, userId, {
  //       status: displayedStatus,
  //     });
  //   }
  // }, [displayedStatus, work.status, work.id, userId, updateWork]);

  // // O trabalho só fica concluído quando todas as tarefas estiverem concluídas.
  // const allTasksCompleted =
  //   tasks.length > 0 &&
  //   tasks.every((task) => task.status === "Concluída");

  // const displayedStatus = allTasksCompleted
  //   ? "Concluída"
  //   : work.status === "Concluída"
  //     ? "Em progresso"
  //     : work.status;

  // Calcular progresso
  const completedTasks = tasks.filter(
    (task) => task.status === "Concluída"
  ).length;

  const progress = tasks.length > 0
    ? (completedTasks / tasks.length) * 100
    : 0;

  return (
    <div
      className="cursor-pointer border-b border-slate-200 py-4 transition hover:bg-slate-50"
      onClick={() => router.push(`/${userId}/gettask/${work.id}`)}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

        {/* Informação do trabalho */}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={`font-semibold ${displayedStatus === "Concluída"
                ? "text-slate-400 line-through"
                : "text-slate-800"
                }`}
            >
              {work.title}
            </h3>

            <Badge className={`border-0 ${statusStyles[displayedStatus]}`}>
              {displayedStatus}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" />
              {unit?.title ?? "Unidade curricular não encontrada"}
            </span>

            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {formatDate(work.date)}
            </span>

            <span className="flex items-center gap-1.5">
              <Clock3 className="h-4 w-4" />
              {work.startTime} - {work.endTime}
            </span>
          </div>

          {/* Progresso das tarefas associadas */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <ListChecks className="h-4 w-4" />
              {completedTasks}/{tasks.length} tarefas concluídas
            </span>

            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-teal-500 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Prioridade e ações */}
        <div className="flex items-center gap-3 sm:justify-end">

          {/* Notificações */}
          <div className="flex items-center justify-center gap-1 sm:justify-end">
            <BellRing className="size-4" />

            <button
              type="button"
              role="switch"
              aria-checked={bellEnabled}
              aria-label="Ativar ou desativar lembrete"
              onClick={(e) => {
                e.stopPropagation();
                handleNotification();
              }}
              className={`relative h-5 w-9 cursor-pointer rounded-full transition-colors ${bellEnabled ? "bg-blue-600" : "bg-slate-300"
                }`}
            >
              <span
                className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${bellEnabled ? "translate-x-0" : "-translate-x-4"
                  }`}
              />
            </button>
          </div>

          {/* Prioridade */}
          <Badge className={`border ${priorityStyles[work.priority]}`}>
            {work.priority}
          </Badge>

          {/* Editar */}
          <button
            type="button"
            aria-label="Editar trabalho"
            className="rounded-lg p-2 text-blue-400 hover:bg-blue-100 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/${userId}/updatetask/${work.id}`);
            }}
          >
            <Pen className="h-5 w-5" />
          </button>

          {/* Eliminar */}
          <button
            type="button"
            aria-label="Eliminar trabalho"
            className="rounded-lg p-2 text-red-400 hover:bg-red-100 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/${userId}/deletetask/${work.id}`);
            }}
          >
            <Trash2 className="h-5 w-5" />
          </button>

        </div>
      </div>
    </div>
  );
}
