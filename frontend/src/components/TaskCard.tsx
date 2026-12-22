
// "use client";

// import {
//   CalendarDays,
//   Clock,
//   BookOpen,
//   CheckCircle2,
//   Circle,
//   Ellipsis,
//   ListChecks,
// } from "lucide-react";

// import { Card, CardContent } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Progress } from "@/components/ui/progress";
// import { Task } from "@/types/task";
// import { useTasks } from "@/context/TasksContext";



// export default function TaskCard({ id, userId}: { id: string, userId: string }) {

//   const { getTaskById, getUnitById } = useTasks()

//   const taskId = getTaskById(id, userId)



//   // const progress =
//   //   totalSubtasks > 0
//   //     ? (completedSubtasks / totalSubtasks) * 100
//   //     : 0;

//   const priorityStyle = {
//     Alta: "bg-red-50 text-red-700 border-red-100",
//     Média: "bg-amber-50 text-amber-700 border-amber-100",
//     Baixa: "bg-emerald-50 text-emerald-700 border-emerald-100",
//   };

//   const statusStyle = {
//     Pendente: "bg-slate-100 text-slate-600",
//     "Em progresso": "bg-teal-50 text-teal-700",
//     Concluída: "bg-emerald-50 text-emerald-700",
//   };

//   return (
//     <div className="w-full max-w-md rounded-2xl border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
//       <div className="space-y-4 p-5">

//         {/* Badges e opções */}
//         <div className="flex items-center justify-between">
//           <div className="flex flex-wrap gap-2">
//             <Badge className={priorityStyle[task.priority]}>
//               {task.priority} prioridade
//             </Badge>

//             <Badge className={statusStyle[task.status]}>
//               {task.status}
//             </Badge>
//           </div>

//           <Button
//             variant="ghost"
//             size="icon"
//             className="text-slate-400"
//             aria-label="Mais opções"
//           >
//             <Ellipsis className="h-5 w-5" />
//           </Button>
//         </div>

//         {/* Informação principal */}
//         <div className="space-y-2">
//           <h3 className="text-lg font-semibold text-slate-800">
//             {task.title}
//           </h3>

//           <p className="text-sm leading-relaxed text-slate-500">
//             {task.description}
//           </p>
//         </div>

//         {/* Disciplina */}
//         <div className="flex items-center gap-2 text-sm text-slate-600">
//           <BookOpen className="h-4 w-4 text-teal-700" />
//           {getUnitById(task.subject, userId)?.title}
//         </div>

//         {/* Prazo */}
//         {/* <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-3">
//           <div className="flex items-center gap-2 text-sm text-slate-600">
//             <CalendarDays className="h-4 w-4 text-slate-500" />
//             {deadline}
//           </div>

//           <div className="flex items-center gap-1 text-xs text-amber-700">
//             <Clock className="h-4 w-4" />
//             Prazo próximo
//           </div>
//         </div>

//         {/* Subtarefas 
//         <div className="space-y-2">
//           <div className="flex justify-between text-xs">
//             <span className="flex items-center gap-1.5 text-slate-500">
//               <ListChecks className="h-4 w-4" />
//               Subtarefas
//             </span>

//             <span className="font-medium text-teal-700">
//               {completedSubtasks}/{totalSubtasks}
//             </span>
//           </div>

//           <Progress value={progress} className="h-2" />
//         </div>

//         {/* Ação 
//         <Button
//           onClick={onComplete}
//           variant={task.status === "Concluída" ? "outline" : "default"}
//           className="w-full rounded-xl"
//           disabled={task.status === "Concluída"}
//         >
//           <CheckCircle2 className="mr-2 h-4 w-4" />
//           {task.status === "Concluída"
//             ? "Tarefa concluída"
//             : "Marcar como concluída"}
//         </Button> */}

//       </div>
//     </div>
//   );
// }
