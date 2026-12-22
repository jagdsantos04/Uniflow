// // 'use client'
// // import { Card, CardContent } from "./ui/card";
// // import { BookOpen, CalendarDays, CheckCircle2, Circle, MoreHorizontal, Pen, Trash, Trash2 } from "lucide-react";
// // import { Badge } from "./ui/badge";
// // import { useTasks } from "@/context/TasksContext";
// // import type { Task } from "@/types/task";
// // import { useRouter } from "next/navigation";

// // const priorityStyles = {
// //   Alta: "bg-red-50 text-red-700 border-red-100",
// //   Média: "bg-amber-50 text-amber-700 border-amber-100",
// //   Baixa: "bg-emerald-50 text-emerald-700 border-emerald-100",
// // };

// // const statusStyles = {
// //   Pendente: "bg-slate-100 text-slate-600",
// //   "Em progresso": "bg-teal-50 text-teal-700",
// //   Concluída: "bg-emerald-50 text-emerald-700",
// // };

// // function formatDate(date: string) {
// //   return new Date(date + "T12:00:00").toLocaleDateString("pt-PT", {
// //     day: "numeric",
// //     month: "short",
// //   });
// // }

// // export default function Task({ task, userId }: { task: Task, userId: string }) {

// //   const router = useRouter()

// //   const { completeTask, getUnitById } = useTasks();

// //   const uc = getUnitById(task.subject, userId)?.title

// //   function toggleTask(id: string) {
// //     completeTask(id)
// //   }

// //   return (
// //     <div
// //       key={task.id}
// //       className="border-b border-slate-200 py-4 cursor-pointer transition hover:bg-slate-50"
// //       onClick={() => router.push(`/${userId}/gettask/${task.id}`)}
// //     >
// //       <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

// //         {/* Concluir tarefa */}
// //         <button
// //           onClick={(e) => {
// //             e.stopPropagation();
// //             toggleTask(task.id);
// //           }}
// //           aria-label={
// //             task.status === "Concluída"
// //               ? "Reabrir tarefa"
// //               : "Concluir tarefa"
// //           }
// //           className="shrink-0 text-teal-700"
// //         >
// //           {task.status === "Concluída" ? (
// //             <CheckCircle2 className="h-6 w-6" />
// //           ) : (
// //             <Circle className="h-6 w-6 text-slate-300 hover:text-teal-600" />
// //           )}
// //         </button>

// //         {/* Informação da tarefa */}
// //         <div className="min-w-0 flex-1 space-y-2">
// //           <div className="flex flex-wrap items-center gap-2">
// //             <h3
// //               className={`font-semibold ${task.status === "Concluída"
// //                   ? "text-slate-400 line-through"
// //                   : "text-slate-800"
// //                 }`}
// //             >
// //               {task.title}
// //             </h3>

// //             <Badge className={`border-0 ${statusStyles[task.status]}`}>
// //               {task.status}
// //             </Badge>
// //           </div>

// //           <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
// //             <span className="flex items-center gap-1.5">
// //               <BookOpen className="h-4 w-4" />
// //               {uc}
// //             </span>

// //             <span className="flex items-center gap-1.5">
// //               <CalendarDays className="h-4 w-4" />
// //               {formatDate(task.date)}
// //             </span>
// //           </div>
// //         </div>

// //         {/* Prioridade e ações */}
// //         <div className="flex items-center justify-between gap-3 sm:justify-end">
// //           <Badge className={`border ${priorityStyles[task.priority]}`}>
// //             {task.priority} prioridade
// //           </Badge>

// //           <button
// //             aria-label="Editar tarefa"
// //             className="rounded-lg p-2 text-blue-400 hover:bg-blue-100 cursor-pointer"
// //             onClick={(e) => {
// //               e.stopPropagation();
// //               router.push(`/${userId}/updatetask/${task.id}`);
// //             }}
// //           >
// //             <Pen className="h-5 w-5" />
// //           </button>

// //           <button
// //             aria-label="Eliminar tarefa"
// //             className="rounded-lg p-2 text-red-400 hover:bg-red-100 cursor-pointer"
// //             onClick={(e) => {
// //               e.stopPropagation();
// //               router.push(`/${userId}/deletetask/${task.id}`);
// //             }}
// //           >
// //             <Trash2 className="h-5 w-5" />
// //           </button>
// //         </div>

// //       </div>
// //     </div>
// //   )
// // }


// 'use client'

// import { Card, CardContent } from "./ui/card";
// import {
//   BookOpen,
//   CalendarDays,
//   CheckCircle2,
//   Circle,
//   Pen,
//   Trash2,
//   ArrowLeftRight,
//   Check,
//   Clock3,
//   BellRing,
// } from "lucide-react";

// import { Badge } from "./ui/badge";
// import { useTasks } from "@/context/TasksContext";
// import type { Task } from "@/types/task";
// import { useRouter } from "next/navigation";

// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "./ui/dropdown-menu";
// import { useState } from "react";
// import { toast } from "./ui/toast";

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

// export default function Task({ task, userId }: { task: Task, userId: string }) {

//   const router = useRouter();

//   const { completeTask, getUnitById, updateTask } = useTasks();

//   const uc = getUnitById(task.subject, userId)?.title;

//   const [bellEnabled, setBellEnabled] = useState(task.isNotification.bell)

//   // function toggleTask(id: string) {
//   //   completeTask(id);
//   // }

//   const handleNotification = () => {
//     const newBellState = !bellEnabled;

//     setBellEnabled(newBellState);

//     updateTask(task.id, {
//       isNotification: {
//         bell: newBellState,
//         daysBefore: task.isNotification.daysBefore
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

//   function changeStatus() {
//     completeTask(task.id);

//     const idT = toast.add({
//       title: "Estado atualizado",
//       description: `estado da tarefa atualizado para ${task.status}`,
//       actionProps: {
//         // children: "Undo",
//         onClick() {
//           toast.close(idT)
//         },
//       },
//     })
//   }

//   return (
//     <div
//       className="border-b border-slate-200 py-4 cursor-pointer transition hover:bg-slate-50"
//       onClick={() => router.push(`/${userId}/gettask/${task.id}`)}
//     >
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

//         {/* Concluir tarefa */}
//         {/* <button
//           onClick={(e) => {
//             e.stopPropagation();
//             toggleTask(task.id);
//           }}
//           aria-label={
//             task.status === "Concluída"
//               ? "Reabrir tarefa"
//               : "Concluir tarefa"
//           }
//           className="shrink-0 text-teal-700"
//         >
//           {task.status === "Concluída" ? (
//             <CheckCircle2 className="h-6 w-6" />
//           ) : (
//             <Circle className="h-6 w-6 text-slate-300 hover:text-teal-600" />
//           )}
//         </button> */}

//         {/* Informação da tarefa */}
//         <div className="min-w-0 flex-1 space-y-2">
//           <div className="flex flex-wrap items-center gap-2">
//             <h3
//               className={`font-semibold ${task.status === "Concluída"
//                 ? "text-slate-400 line-through"
//                 : "text-slate-800"
//                 }`}
//             >
//               {task.title}
//             </h3>

//             <Badge className={`border-0 ${statusStyles[task.status]}`}>
//               {task.status}
//             </Badge>

//             {/* Alterar estado */}
//           </div>

//           <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
//             <span className="flex items-center gap-1.5">
//               <BookOpen className="h-4 w-4" />
//               {uc}
//             </span>

//             <span className="flex items-center gap-1.5">
//               <CalendarDays className="h-4 w-4" />
//               {formatDate(task.date)}
//             </span>
//           </div>
//         </div>

//         {/* Prioridade e ações */}
//         <div className="flex items-center justify-between gap-3 sm:justify-end">
//           <div className="flex items-center justify-center gap-1 sm:justify-end ">
//             <BellRing className="size-4"/>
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
//           <button
//             aria-label="Atualizar estado"
//             onClick={(e) => {
//               e.stopPropagation();
//               changeStatus();
//             }}
//             className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer hover:shadow-sm ${task.status === "Pendente"
//               ? "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
//               : task.status === "Em progresso"
//                 ? "bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100"
//                 : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
//               }`}
//           >
//             {task.status === "Pendente" ? (
//               <Circle className="h-3.5 w-3.5" />
//             ) : task.status === "Em progresso" ? (
//               <Clock3 className="h-3.5 w-3.5" />
//             ) : (
//               <CheckCircle2 className="h-3.5 w-3.5" />
//             )}

//             {task.status}

//             <ArrowLeftRight className="h-3 w-3 opacity-60" />
//           </button>

//           <Badge className={`border ${priorityStyles[task.priority]}`}>
//             {task.priority}
//           </Badge>

//           <button
//             aria-label="Editar tarefa"
//             className="rounded-lg p-2 text-blue-400 hover:bg-blue-100 cursor-pointer"
//             onClick={(e) => {
//               e.stopPropagation();
//               router.push(`/${userId}/updatetask/${task.id}`);
//             }}
//           >
//             <Pen className="h-5 w-5" />
//           </button>

//           <button
//             aria-label="Eliminar tarefa"
//             className="rounded-lg p-2 text-red-400 hover:bg-red-100 cursor-pointer"
//             onClick={(e) => {
//               e.stopPropagation();
//               router.push(`/${userId}/deletetask/${task.id}`);
//             }}
//           >
//             <Trash2 className="h-5 w-5" />
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }


'use client'

import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Circle,
  Pen,
  Trash2,
  ArrowLeftRight,
  Clock3,
  BellRing,
} from "lucide-react";

import { Badge } from "./ui/badge";
import { useTasks } from "@/context/TasksContext";
import type { Task as TaskType } from "@/types/task";
import type { Notification as NotificationType } from "@/types/notification";
import { useRouter } from "next/navigation";
import { toast } from "./ui/toast";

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

export default function Task({
  task,
  userId,
}: {
  task: TaskType;
  userId: string;
}) {
  const router = useRouter();

  const { getUnitById, updateTask, addNotification, notifications } = useTasks();

  const uc = getUnitById(task.subject, userId)?.title;

  // O valor vem diretamente do Context
  const bellEnabled = task.isNotification.bell;

  // Ativar/desativar notificação
  const handleNotification = () => {
    const newBellState = !task.isNotification.bell;

    updateTask(task.id, {
      isNotification: {
        bell: newBellState,
        daysBefore: task.isNotification.daysBefore,
      },
    });

    // if (newBellState) {
    //   toast.add({
    //     title: "Notificação ativada",
    //     description: `Se quiseres que esta notificação apareça na aba das notificações, tens de lhe atribuir quantos dias de antecedência queres. Para tal, clica na tarefa e vai a lembretes.`,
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

    if (!task.isNotification.bell) return

    const taskDate = new Date(`${task.date}T00:00:00`)

    const notificationDate = new Date(taskDate)

    notificationDate.setDate(
      taskDate.getDate() - task.isNotification.daysBefore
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
        userId: task.userId,
        title: `Lembrete de Tarefa: ${task.title}`,
        message: `O teste "${task.title}" está programada para ${task.date}. ${daysLeft === 0
          ? "É hoje!"
          : daysLeft === 1
            ? "Falta 1 dia para a data da tarefa."
            : daysLeft > 1
              ? `Faltam ${daysLeft} dias para a data da tarefa.`
              : "A data da tarefa já passou."
          }`,
        taskId: task.id,
      }

      const alreadyExists = notifications.some(
        (n) =>
          n.userId === task.userId &&
          n.taskId === task.id
      )

      if (!alreadyExists) {
        addNotification(notification)
      }
    }
  };


  // Alterar estado da tarefa
  function changeStatus() {
    const nextStatus: TaskType["status"] =
      task.status === "Pendente"
        ? "Em progresso"
        : "Concluída";

    updateTask(task.id, {
      status: nextStatus,
    });

    if (task.status != "Concluída") {
      toast.add({
        title: "Estado atualizado",
        description: `Estado da tarefa atualizado para ${nextStatus}.`,
      });
    }
  }

  return (
    <div
      className="border-b border-slate-200 py-4 cursor-pointer transition hover:bg-slate-50"
      onClick={() => router.push(`/${userId}/gettask/${task.id}`)}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

        {/* Informação da tarefa */}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={`font-semibold ${task.status === "Concluída"
                ? "text-slate-400 line-through"
                : "text-slate-800"
                }`}
            >
              {task.title}
            </h3>

            <Badge className={`border-0 ${statusStyles[task.status]}`}>
              {task.status}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" />
              {uc}
            </span>

            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {formatDate(task.date)}
            </span>

             <span className="flex items-center gap-1.5">
              <Clock3 className="h-4 w-4" />
              {task.startTime} - {task.endTime}
            </span>
          </div>
        </div>

        {/* Prioridade e ações */}
        <div className="flex items-center justify-between gap-3 sm:justify-end">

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

          {/* Alterar estado */}
          <button
            type="button"
            aria-label="Atualizar estado"
            onClick={(e) => {
              e.stopPropagation();
              changeStatus();
            }}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer hover:shadow-sm ${task.status === "Pendente"
              ? "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
              : task.status === "Em progresso"
                ? "bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100"
                : "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
              }`}
          >
            {task.status === "Pendente" ? (
              <Circle className="h-3.5 w-3.5" />
            ) : task.status === "Em progresso" ? (
              <Clock3 className="h-3.5 w-3.5" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" />
            )}

            {task.status}

            <ArrowLeftRight className="h-3 w-3 opacity-60" />
          </button>

          {/* Prioridade */}
          <Badge className={`border ${priorityStyles[task.priority]}`}>
            {task.priority}
          </Badge>

          {/* Editar */}
          <button
            type="button"
            aria-label="Editar tarefa"
            className="rounded-lg p-2 text-blue-400 hover:bg-blue-100 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/${userId}/updatetask/${task.id}`);
            }}
          >
            <Pen className="h-5 w-5" />
          </button>

          {/* Eliminar */}
          <button
            type="button"
            aria-label="Eliminar tarefa"
            className="rounded-lg p-2 text-red-400 hover:bg-red-100 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/${userId}/deletetask/${task.id}`);
            }}
          >
            <Trash2 className="h-5 w-5" />
          </button>

        </div>
      </div>
    </div>
  );
}
