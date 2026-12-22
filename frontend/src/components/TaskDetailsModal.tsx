
// // // // "use client"

// // // // import { X } from "lucide-react"
// // // // import { useRouter } from "next/navigation"

// // // // import TaskCard from "@/components/TaskCard"

// // // // export default function TaskDetailsModal({
// // // //   id,
// // // //   userId,
// // // // }: {
// // // //   id: string
// // // //   userId: string
// // // // }) {
// // // //   const router = useRouter()

// // // //   return (
// // // //     <div
// // // //       className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
// // // //       onClick={() => router.back()}
// // // //     >
// // // //       <div
// // // //         className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
// // // //         onClick={(e) => e.stopPropagation()}
// // // //       >
// // // //         {/* Cabeçalho */}
// // // //         <div className="mb-6 flex items-center justify-between">
// // // //           <div>
// // // //             <h2 className="text-xl font-bold text-slate-800">
// // // //               Detalhes da tarefa
// // // //             </h2>
// // // //             <p className="mt-1 text-sm text-slate-500">
// // // //               Consulta os detalhes da tua tarefa.
// // // //             </p>
// // // //           </div>

// // // //           <button
// // // //             onClick={() => router.back()}
// // // //             aria-label="Fechar"
// // // //             className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
// // // //           >
// // // //             <X className="h-5 w-5" />
// // // //           </button>
// // // //         </div>

// // // //         {/* Conteúdo */}
// // // //         <TaskCard id={id} userId={userId} />
// // // //       </div>
// // // //     </div>
// // // //   )
// // // // }

// // // "use client"

// // // import { useState } from "react"
// // // import { Bell, X } from "lucide-react"
// // // import { useRouter } from "next/navigation"

// // // import TaskCard from "@/components/TaskCard"
// // // import { useTasks } from "@/context/TasksContext"

// // // type Tab = "details" | "reminders"

// // // export default function TaskDetailsModal({
// // //   id,
// // //   userId,
// // // }: {
// // //   id: string
// // //   userId: string
// // // }) {
// // //   const router = useRouter()

// // //   const { getTaskById, updateTask } = useTasks()

// // //   const task = getTaskById(id, userId)

// // //   const [activeTab, setActiveTab] = useState<Tab>("details")
// // //   const [bellEnabled, setBellEnabled] = useState(task?.isNotification.bell ?? false)
// // //   const [daysBefore, setDaysBefore] = useState(task?.isNotification.daysBefore?.toString() ?? "1")

// // //   return (
// // //     <div
// // //       className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
// // //       onClick={() => router.back()}
// // //     >
// // //       <div
// // //         className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
// // //         onClick={(e) => e.stopPropagation()}
// // //       >
// // //         {/* Cabeçalho */}
// // //         <div className="mb-5 flex items-center justify-between">
// // //           <div>
// // //             <h2 className="text-xl font-bold text-slate-800">
// // //               Detalhes da tarefa
// // //             </h2>
// // //             <p className="mt-1 text-sm text-slate-500">
// // //               Consulta e gere as definições da tua tarefa.
// // //             </p>
// // //           </div>

// // //           <button
// // //             onClick={() => router.back()}
// // //             aria-label="Fechar"
// // //             className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
// // //           >
// // //             <X className="h-5 w-5" />
// // //           </button>
// // //         </div>

// // //         {/* Tabs */}
// // //         <div className="mb-6 flex border-b border-slate-200">
// // //           <button
// // //             onClick={() => setActiveTab("details")}
// // //             className={`flex-1 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${activeTab === "details"
// // //               ? "border-blue-600 text-blue-600"
// // //               : "border-transparent text-slate-500 hover:text-slate-700"
// // //               }`}
// // //           >
// // //             Detalhes
// // //           </button>

// // //           <button
// // //             onClick={() => setActiveTab("reminders")}
// // //             className={`flex-1 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${activeTab === "reminders"
// // //               ? "border-blue-600 text-blue-600"
// // //               : "border-transparent text-slate-500 hover:text-slate-700"
// // //               }`}
// // //           >
// // //             Lembretes
// // //           </button>
// // //         </div>

// // //         {/* Conteúdo */}
// // //         {activeTab === "details" && (
// // //           <TaskCard id={id} userId={userId} />
// // //         )}

// // //         {activeTab === "reminders" && (
// // //           <div className="space-y-6">
// // //             {/* Ativar lembrete */}
// // //             <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
// // //               <div className="flex items-center gap-3">
// // //                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
// // //                   <Bell className="h-5 w-5" />
// // //                 </div>

// // //                 <div>
// // //                   <p className="font-semibold text-slate-800">
// // //                     Notificação de lembrete
// // //                   </p>
// // //                   <p className="text-sm text-slate-500">
// // //                     Recebe um aviso antes da tarefa.
// // //                   </p>
// // //                 </div>
// // //               </div>

// // //               <button
// // //                 type="button"
// // //                 role="switch"
// // //                 aria-checked={bellEnabled}
// // //                 aria-label="Ativar ou desativar lembrete"
// // //                 onClick={() => setBellEnabled(!bellEnabled)}
// // //                 className={`relative h-6 w-11 rounded-full transition-colors ${bellEnabled ? "bg-blue-600" : "bg-slate-300"
// // //                   }`}
// // //               >
// // //                 <span
// // //                   className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${bellEnabled ? "translate-x-5" : "translate-x-0.5"
// // //                     }`}
// // //                 />
// // //               </button>
// // //             </div>

// // //             {/* Escolher antecedência */}
// // //             <div className={`space-y-2 ${!bellEnabled ? "opacity-50" : ""}`}>
// // //               <label
// // //                 htmlFor="daysBefore"
// // //                 className="text-sm font-semibold text-slate-700"
// // //               >
// // //                 Quando queres ser avisado?
// // //               </label>

// // //               <select
// // //                 id="daysBefore"
// // //                 value={daysBefore}
// // //                 onChange={(e) => setDaysBefore(e.target.value)}
// // //                 disabled={!bellEnabled}
// // //                 className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed"
// // //               >
// // //                 <option value="1">1 dia antes</option>
// // //                 <option value="3">3 dias antes</option>
// // //                 <option value="5">5 dias antes</option>
// // //               </select>

// // //               <p className="text-xs text-slate-400">
// // //                 Serás notificado {daysBefore} dia(s) antes da data da tarefa.
// // //               </p>
// // //             </div>

// // //             {/* Estado */}
// // //             <div className="rounded-xl bg-slate-50 p-4">
// // //               <p className="text-sm text-slate-600">
// // //                 {bellEnabled
// // //                   ? `O lembrete está ativado. Vais receber uma notificação ${daysBefore} dia(s) antes da tarefa.`
// // //                   : "Os lembretes estão desativados para esta tarefa."}
// // //               </p>
// // //             </div>

// // //             <div>
// // //               <button
// // //                 type="button"
// // //                 onClick={() => {
// // //                   updateTask(id, {
// // //                     isNotification: {
// // //                       bell: bellEnabled,
// // //                       daysBefore: Number(daysBefore),
// // //                     },
// // //                   })

// // //                   router.back()
// // //                 }}
// // //                 className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
// // //               >
// // //                 Salvar Alterações
// // //               </button>
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   )
// // // }

// // "use client"

// // import { useState } from "react"
// // import { Bell, X, CalendarDays, Clock, BookOpen, Flag, CircleCheck } from "lucide-react"
// // import { useRouter } from "next/navigation"

// // import { useTasks } from "@/context/TasksContext"

// // type Tab = "details" | "reminders"

// // export default function TaskDetailsModal({
// //   id,
// //   userId,
// // }: {
// //   id: string
// //   userId: string
// // }) {
// //   const router = useRouter()

// //   const { getTaskById, getUnitById, updateTask, getWorkById } = useTasks()

// //   const task = getTaskById(id, userId)
// //   const unit = task ? getUnitById(task.subject, userId) : undefined
// //   const work = task && task.workId ? getWorkById(task.workId, userId) : undefined 


// //   const [activeTab, setActiveTab] = useState<Tab>("details")
// //   const [bellEnabled, setBellEnabled] = useState(task?.isNotification.bell ?? false)
// //   const [daysBefore, setDaysBefore] = useState(
// //     task?.isNotification.daysBefore?.toString() ?? "1"
// //   )

// //   const priorityStyles = {
// //     Alta: "bg-red-50 text-red-700 border-red-200",
// //     Média: "bg-yellow-50 text-yellow-700 border-yellow-200",
// //     Baixa: "bg-green-50 text-green-700 border-green-200",
// //   }

// //   const statusStyles = {
// //     Pendente: "bg-slate-100 text-slate-700",
// //     "Em progresso": "bg-blue-50 text-blue-700",
// //     Concluída: "bg-green-50 text-green-700",
// //   }

// //   return (
// //     <div
// //       className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
// //       onClick={() => router.back()}
// //     >
// //       <div
// //         className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent"
// //         onClick={(e) => e.stopPropagation()}
// //       >
// //         {/* Cabeçalho */}
// //         <div className="mb-5 flex items-center justify-between">
// //           <div>
// //             <h2 className="text-xl font-bold text-slate-800">
// //               Detalhes da tarefa
// //             </h2>
// //             <p className="mt-1 text-sm text-slate-500">
// //               Consulta e gere as definições da tua tarefa.
// //             </p>
// //           </div>

// //           <button
// //             onClick={() => router.back()}
// //             aria-label="Fechar"
// //             className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
// //           >
// //             <X className="h-5 w-5" />
// //           </button>
// //         </div>

// //         {/* Tabs */}
// //         <div className="mb-6 flex border-b border-slate-200">
// //           <button
// //             onClick={() => setActiveTab("details")}
// //             className={`flex-1 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${activeTab === "details"
// //                 ? "border-blue-600 text-blue-600"
// //                 : "border-transparent text-slate-500 hover:text-slate-700"
// //               }`}
// //           >
// //             Detalhes
// //           </button>

// //           <button
// //             onClick={() => setActiveTab("reminders")}
// //             className={`flex-1 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${activeTab === "reminders"
// //                 ? "border-blue-600 text-blue-600"
// //                 : "border-transparent text-slate-500 hover:text-slate-700"
// //               }`}
// //           >
// //             Lembretes
// //           </button>
// //         </div>

// //         {/* Conteúdo - Detalhes */}
// //         {activeTab === "details" && (
// //           <div className="space-y-5">
// //             {!task ? (
// //               <p className="py-6 text-center text-sm text-slate-500">
// //                 Não foi possível encontrar esta tarefa.
// //               </p>
// //             ) : (
// //               <>
// //                 {/* Título */}
// //                 <div>
// //                   <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400">
// //                     Título
// //                   </p>
// //                   <h3 className="text-lg font-bold text-slate-800">
// //                     {task.title}
// //                   </h3>
// //                 </div>

// //                 {/* Unidade curricular */}
// //                 <div className="flex items-start gap-3">
// //                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
// //                     <BookOpen className="h-4 w-4" />
// //                   </div>
// //                   <div>
// //                     <p className="text-xs text-slate-400">
// //                       Unidade curricular
// //                     </p>
// //                     <p className="text-sm font-medium text-slate-700">
// //                       {unit?.title ?? "Unidade curricular não encontrada"}
// //                     </p>
// //                   </div>
// //                 </div>

// //                 {/* Trabalho associado */}
// //                 <div className="flex items-start gap-3">
// //                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
// //                     <BookOpen className="h-4 w-4" />
// //                   </div>

// //                   <div>
// //                     <p className="text-xs text-slate-400">
// //                       Trabalho associado
// //                     </p>
// //                     <p className="text-sm font-medium text-slate-700">
// //                       {work?.title ?? "Não tem nenhum trabalho associado"}
// //                     </p>
// //                   </div>
// //                 </div>

// //                 {/* Descrição */}
// //                 <div>
// //                   <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
// //                     Descrição
// //                   </p>
// //                   <div className="min-h-16 rounded-xl bg-slate-50 p-3">
// //                     <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
// //                       {task.description || "Sem descrição."}
// //                     </p>
// //                   </div>
// //                 </div>

// //                 {/* Data */}
// //                 <div className="flex items-start gap-3">
// //                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
// //                     <CalendarDays className="h-4 w-4" />
// //                   </div>
// //                   <div>
// //                     <p className="text-xs text-slate-400">Data</p>
// //                     <p className="text-sm font-medium text-slate-700">
// //                       {new Date(`${task.date}T00:00:00`).toLocaleDateString(
// //                         "pt-PT",
// //                         {
// //                           day: "2-digit",
// //                           month: "long",
// //                           year: "numeric",
// //                         }
// //                       )}
// //                     </p>
// //                   </div>
// //                 </div>

// //                 {/* Horário */}
// //                 <div className="flex items-start gap-3">
// //                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
// //                     <Clock className="h-4 w-4" />
// //                   </div>
// //                   <div>
// //                     <p className="text-xs text-slate-400">Horário</p>
// //                     <p className="text-sm font-medium text-slate-700">
// //                       {task.startTime} - {task.endTime}
// //                     </p>
// //                   </div>
// //                 </div>

// //                 {/* Prioridade e Estado */}
// //                 <div className="grid grid-cols-2 gap-4">
// //                   <div>
// //                     <div className="mb-2 flex items-center gap-2">
// //                       <Flag className="h-4 w-4 text-slate-400" />
// //                       <p className="text-xs font-medium text-slate-400">
// //                         Prioridade
// //                       </p>
// //                     </div>
// //                     <span
// //                       className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${priorityStyles[task.priority] ??
// //                         "border-slate-200 bg-slate-50 text-slate-600"
// //                         }`}
// //                     >
// //                       {task.priority}
// //                     </span>
// //                   </div>

// //                   <div>
// //                     <div className="mb-2 flex items-center gap-2">
// //                       <CircleCheck className="h-4 w-4 text-slate-400" />
// //                       <p className="text-xs font-medium text-slate-400">
// //                         Estado
// //                       </p>
// //                     </div>
// //                     <span
// //                       className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[task.status] ??
// //                         "bg-slate-100 text-slate-600"
// //                         }`}
// //                     >
// //                       {task.status}
// //                     </span>
// //                   </div>
// //                 </div>
// //               </>
// //             )}
// //           </div>
// //         )}

// //         {/* Conteúdo - Lembretes */}
// //         {activeTab === "reminders" && (
// //           <div className="space-y-6">
// //             {/* Ativar lembrete */}
// //             <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
// //               <div className="flex items-center gap-3">
// //                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
// //                   <Bell className="h-5 w-5" />
// //                 </div>

// //                 <div>
// //                   <p className="font-semibold text-slate-800">
// //                     Notificação de lembrete
// //                   </p>
// //                   <p className="text-sm text-slate-500">
// //                     Recebe um aviso antes da tarefa.
// //                   </p>
// //                 </div>
// //               </div>

// //               <button
// //                 type="button"
// //                 role="switch"
// //                 aria-checked={bellEnabled}
// //                 aria-label="Ativar ou desativar lembrete"
// //                 onClick={() => setBellEnabled(!bellEnabled)}
// //                 className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer ${bellEnabled ? "bg-blue-600" : "bg-slate-300"
// //                   }`}
// //               >
// //                 <span
// //                   className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${bellEnabled ? "translate-x-0" : "-translate-x-5"
// //                     }`}
// //                 />
// //               </button>
// //             </div>

// //             {/* Escolher antecedência */}
// //             <div className={`space-y-2 ${!bellEnabled ? "opacity-50" : ""}`}>
// //               <label
// //                 htmlFor="daysBefore"
// //                 className="text-sm font-semibold text-slate-700"
// //               >
// //                 Quando queres ser avisado?
// //               </label>

// //               <select
// //                 id="daysBefore"
// //                 value={daysBefore}
// //                 onChange={(e) => setDaysBefore(e.target.value)}
// //                 disabled={!bellEnabled}
// //                 className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed"
// //               >
// //                 <option value="1">1 dia antes</option>
// //                 <option value="3">3 dias antes</option>
// //                 <option value="5">5 dias antes</option>
// //               </select>

// //               <p className="text-xs text-slate-400">
// //                 Serás notificado {daysBefore} dia(s) antes da data da tarefa.
// //               </p>
// //             </div>

// //             {/* Estado */}
// //             <div className="rounded-xl bg-slate-50 p-4">
// //               <p className="text-sm text-slate-600">
// //                 {bellEnabled
// //                   ? `O lembrete está ativado. Vais receber uma notificação ${daysBefore} dia(s) antes da tarefa.`
// //                   : "Os lembretes estão desativados para esta tarefa."}
// //               </p>
// //             </div>

// //             {/* Guardar */}
// //             <div>
// //               <button
// //                 type="button"
// //                 onClick={() => {
// //                   updateTask(id, {
// //                     isNotification: {
// //                       bell: bellEnabled,
// //                       daysBefore: Number(daysBefore),
// //                     },
// //                   })

// //                   router.back()
// //                 }}
// //                 className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
// //               >
// //                 Salvar Alterações
// //               </button>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   )
// // }

// // // "use client"

// // // import { X } from "lucide-react"
// // // import { useRouter } from "next/navigation"

// // // import TaskCard from "@/components/TaskCard"

// // // export default function TaskDetailsModal({
// // //   id,
// // //   userId,
// // // }: {
// // //   id: string
// // //   userId: string
// // // }) {
// // //   const router = useRouter()

// // //   return (
// // //     <div
// // //       className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
// // //       onClick={() => router.back()}
// // //     >
// // //       <div
// // //         className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
// // //         onClick={(e) => e.stopPropagation()}
// // //       >
// // //         {/* Cabeçalho */}
// // //         <div className="mb-6 flex items-center justify-between">
// // //           <div>
// // //             <h2 className="text-xl font-bold text-slate-800">
// // //               Detalhes da tarefa
// // //             </h2>
// // //             <p className="mt-1 text-sm text-slate-500">
// // //               Consulta os detalhes da tua tarefa.
// // //             </p>
// // //           </div>

// // //           <button
// // //             onClick={() => router.back()}
// // //             aria-label="Fechar"
// // //             className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
// // //           >
// // //             <X className="h-5 w-5" />
// // //           </button>
// // //         </div>

// // //         {/* Conteúdo */}
// // //         <TaskCard id={id} userId={userId} />
// // //       </div>
// // //     </div>
// // //   )
// // // }

// // "use client"

// // import { useState } from "react"
// // import { Bell, X } from "lucide-react"
// // import { useRouter } from "next/navigation"

// // import TaskCard from "@/components/TaskCard"
// // import { useTasks } from "@/context/TasksContext"

// // type Tab = "details" | "reminders"

// // export default function TaskDetailsModal({
// //   id,
// //   userId,
// // }: {
// //   id: string
// //   userId: string
// // }) {
// //   const router = useRouter()

// //   const { getTaskById, updateTask } = useTasks()

// //   const task = getTaskById(id, userId)

// //   const [activeTab, setActiveTab] = useState<Tab>("details")
// //   const [bellEnabled, setBellEnabled] = useState(task?.isNotification.bell ?? false)
// //   const [daysBefore, setDaysBefore] = useState(task?.isNotification.daysBefore?.toString() ?? "1")

// //   return (
// //     <div
// //       className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
// //       onClick={() => router.back()}
// //     >
// //       <div
// //         className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
// //         onClick={(e) => e.stopPropagation()}
// //       >
// //         {/* Cabeçalho */}
// //         <div className="mb-5 flex items-center justify-between">
// //           <div>
// //             <h2 className="text-xl font-bold text-slate-800">
// //               Detalhes da tarefa
// //             </h2>
// //             <p className="mt-1 text-sm text-slate-500">
// //               Consulta e gere as definições da tua tarefa.
// //             </p>
// //           </div>

// //           <button
// //             onClick={() => router.back()}
// //             aria-label="Fechar"
// //             className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
// //           >
// //             <X className="h-5 w-5" />
// //           </button>
// //         </div>

// //         {/* Tabs */}
// //         <div className="mb-6 flex border-b border-slate-200">
// //           <button
// //             onClick={() => setActiveTab("details")}
// //             className={`flex-1 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${activeTab === "details"
// //               ? "border-blue-600 text-blue-600"
// //               : "border-transparent text-slate-500 hover:text-slate-700"
// //               }`}
// //           >
// //             Detalhes
// //           </button>

// //           <button
// //             onClick={() => setActiveTab("reminders")}
// //             className={`flex-1 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${activeTab === "reminders"
// //               ? "border-blue-600 text-blue-600"
// //               : "border-transparent text-slate-500 hover:text-slate-700"
// //               }`}
// //           >
// //             Lembretes
// //           </button>
// //         </div>

// //         {/* Conteúdo */}
// //         {activeTab === "details" && (
// //           <TaskCard id={id} userId={userId} />
// //         )}

// //         {activeTab === "reminders" && (
// //           <div className="space-y-6">
// //             {/* Ativar lembrete */}
// //             <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
// //               <div className="flex items-center gap-3">
// //                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
// //                   <Bell className="h-5 w-5" />
// //                 </div>

// //                 <div>
// //                   <p className="font-semibold text-slate-800">
// //                     Notificação de lembrete
// //                   </p>
// //                   <p className="text-sm text-slate-500">
// //                     Recebe um aviso antes da tarefa.
// //                   </p>
// //                 </div>
// //               </div>

// //               <button
// //                 type="button"
// //                 role="switch"
// //                 aria-checked={bellEnabled}
// //                 aria-label="Ativar ou desativar lembrete"
// //                 onClick={() => setBellEnabled(!bellEnabled)}
// //                 className={`relative h-6 w-11 rounded-full transition-colors ${bellEnabled ? "bg-blue-600" : "bg-slate-300"
// //                   }`}
// //               >
// //                 <span
// //                   className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${bellEnabled ? "translate-x-5" : "translate-x-0.5"
// //                     }`}
// //                 />
// //               </button>
// //             </div>

// //             {/* Escolher antecedência */}
// //             <div className={`space-y-2 ${!bellEnabled ? "opacity-50" : ""}`}>
// //               <label
// //                 htmlFor="daysBefore"
// //                 className="text-sm font-semibold text-slate-700"
// //               >
// //                 Quando queres ser avisado?
// //               </label>

// //               <select
// //                 id="daysBefore"
// //                 value={daysBefore}
// //                 onChange={(e) => setDaysBefore(e.target.value)}
// //                 disabled={!bellEnabled}
// //                 className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed"
// //               >
// //                 <option value="1">1 dia antes</option>
// //                 <option value="3">3 dias antes</option>
// //                 <option value="5">5 dias antes</option>
// //               </select>

// //               <p className="text-xs text-slate-400">
// //                 Serás notificado {daysBefore} dia(s) antes da data da tarefa.
// //               </p>
// //             </div>

// //             {/* Estado */}
// //             <div className="rounded-xl bg-slate-50 p-4">
// //               <p className="text-sm text-slate-600">
// //                 {bellEnabled
// //                   ? `O lembrete está ativado. Vais receber uma notificação ${daysBefore} dia(s) antes da tarefa.`
// //                   : "Os lembretes estão desativados para esta tarefa."}
// //               </p>
// //             </div>

// //             <div>
// //               <button
// //                 type="button"
// //                 onClick={() => {
// //                   updateTask(id, {
// //                     isNotification: {
// //                       bell: bellEnabled,
// //                       daysBefore: Number(daysBefore),
// //                     },
// //                   })

// //                   router.back()
// //                 }}
// //                 className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
// //               >
// //                 Salvar Alterações
// //               </button>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   )
// // }

// "use client"

// import { useState } from "react"
// import { Bell, X, CalendarDays, Clock, BookOpen, Flag, CircleCheck } from "lucide-react"
// import { useRouter } from "next/navigation"

// import { useTasks } from "@/context/TasksContext"

// type Tab = "details" | "reminders"

// export default function TaskDetailsModal({
//   id,
//   userId,
// }: {
//   id: string
//   userId: string
// }) {
//   const router = useRouter()

//   const { getTaskById, getUnitById, updateTask, getWorkById } = useTasks()

//   const task = getTaskById(id, userId)
//   const unit = task ? getUnitById(task.subject, userId) : undefined
//   const work = task && task.workId ? getWorkById(task.workId, userId) : undefined 


//   const [activeTab, setActiveTab] = useState<Tab>("details")
//   const [bellEnabled, setBellEnabled] = useState(task?.isNotification.bell ?? false)
//   const [daysBefore, setDaysBefore] = useState(
//     task?.isNotification.daysBefore?.toString() ?? "1"
//   )

//   const priorityStyles = {
//     Alta: "bg-red-50 text-red-700 border-red-200",
//     Média: "bg-yellow-50 text-yellow-700 border-yellow-200",
//     Baixa: "bg-green-50 text-green-700 border-green-200",
//   }

//   const statusStyles = {
//     Pendente: "bg-slate-100 text-slate-700",
//     "Em progresso": "bg-blue-50 text-blue-700",
//     Concluída: "bg-green-50 text-green-700",
//   }

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
//       onClick={() => router.back()}
//     >
//       <div
//         className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent"
//         onClick={(e) => e.stopPropagation()}
//       >
//         {/* Cabeçalho */}
//         <div className="mb-5 flex items-center justify-between">
//           <div>
//             <h2 className="text-xl font-bold text-slate-800">
//               Detalhes da tarefa
//             </h2>
//             <p className="mt-1 text-sm text-slate-500">
//               Consulta e gere as definições da tua tarefa.
//             </p>
//           </div>

//           <button
//             onClick={() => router.back()}
//             aria-label="Fechar"
//             className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
//           >
//             <X className="h-5 w-5" />
//           </button>
//         </div>

//         {/* Tabs */}
//         <div className="mb-6 flex border-b border-slate-200">
//           <button
//             onClick={() => setActiveTab("details")}
//             className={`flex-1 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${activeTab === "details"
//                 ? "border-blue-600 text-blue-600"
//                 : "border-transparent text-slate-500 hover:text-slate-700"
//               }`}
//           >
//             Detalhes
//           </button>

//           <button
//             onClick={() => setActiveTab("reminders")}
//             className={`flex-1 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${activeTab === "reminders"
//                 ? "border-blue-600 text-blue-600"
//                 : "border-transparent text-slate-500 hover:text-slate-700"
//               }`}
//           >
//             Lembretes
//           </button>
//         </div>

//         {/* Conteúdo - Detalhes */}
//         {activeTab === "details" && (
//           <div className="space-y-5">
//             {!task ? (
//               <p className="py-6 text-center text-sm text-slate-500">
//                 Não foi possível encontrar esta tarefa.
//               </p>
//             ) : (
//               <>
//                 {/* Título */}
//                 <div>
//                   <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400">
//                     Título
//                   </p>
//                   <h3 className="text-lg font-bold text-slate-800">
//                     {task.title}
//                   </h3>
//                 </div>

//                 {/* Unidade curricular */}
//                 <div className="flex items-start gap-3">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
//                     <BookOpen className="h-4 w-4" />
//                   </div>
//                   <div>
//                     <p className="text-xs text-slate-400">
//                       Unidade curricular
//                     </p>
//                     <p className="text-sm font-medium text-slate-700">
//                       {unit?.title ?? "Unidade curricular não encontrada"}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Trabalho associado */}
//                 <div className="flex items-start gap-3">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
//                     <BookOpen className="h-4 w-4" />
//                   </div>

//                   <div>
//                     <p className="text-xs text-slate-400">
//                       Trabalho associado
//                     </p>
//                     <p className="text-sm font-medium text-slate-700">
//                       {work?.title ?? "Não tem nenhum trabalho associado"}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Descrição */}
//                 <div>
//                   <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
//                     Descrição
//                   </p>
//                   <div className="min-h-16 rounded-xl bg-slate-50 p-3">
//                     <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
//                       {task.description || "Sem descrição."}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Data */}
//                 <div className="flex items-start gap-3">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
//                     <CalendarDays className="h-4 w-4" />
//                   </div>
//                   <div>
//                     <p className="text-xs text-slate-400">Data</p>
//                     <p className="text-sm font-medium text-slate-700">
//                       {new Date(`${task.date}T00:00:00`).toLocaleDateString(
//                         "pt-PT",
//                         {
//                           day: "2-digit",
//                           month: "long",
//                           year: "numeric",
//                         }
//                       )}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Horário */}
//                 <div className="flex items-start gap-3">
//                   <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
//                     <Clock className="h-4 w-4" />
//                   </div>
//                   <div>
//                     <p className="text-xs text-slate-400">Horário</p>
//                     <p className="text-sm font-medium text-slate-700">
//                       {task.startTime} - {task.endTime}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Prioridade e Estado */}
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <div className="mb-2 flex items-center gap-2">
//                       <Flag className="h-4 w-4 text-slate-400" />
//                       <p className="text-xs font-medium text-slate-400">
//                         Prioridade
//                       </p>
//                     </div>
//                     <span
//                       className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${priorityStyles[task.priority] ??
//                         "border-slate-200 bg-slate-50 text-slate-600"
//                         }`}
//                     >
//                       {task.priority}
//                     </span>
//                   </div>

//                   <div>
//                     <div className="mb-2 flex items-center gap-2">
//                       <CircleCheck className="h-4 w-4 text-slate-400" />
//                       <p className="text-xs font-medium text-slate-400">
//                         Estado
//                       </p>
//                     </div>
//                     <span
//                       className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[task.status] ??
//                         "bg-slate-100 text-slate-600"
//                         }`}
//                     >
//                       {task.status}
//                     </span>
//                   </div>
//                 </div>
//               </>
//             )}
//           </div>
//         )}

//         {/* Conteúdo - Lembretes */}
//         {activeTab === "reminders" && (
//           <div className="space-y-6">
//             {/* Ativar lembrete */}
//             <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
//                   <Bell className="h-5 w-5" />
//                 </div>

//                 <div>
//                   <p className="font-semibold text-slate-800">
//                     Notificação de lembrete
//                   </p>
//                   <p className="text-sm text-slate-500">
//                     Recebe um aviso antes da tarefa.
//                   </p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 role="switch"
//                 aria-checked={bellEnabled}
//                 aria-label="Ativar ou desativar lembrete"
//                 onClick={() => setBellEnabled(!bellEnabled)}
//                 className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer ${bellEnabled ? "bg-blue-600" : "bg-slate-300"
//                   }`}
//               >
//                 <span
//                   className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${bellEnabled ? "translate-x-0" : "-translate-x-5"
//                     }`}
//                 />
//               </button>
//             </div>

//             {/* Escolher antecedência */}
//             <div className={`space-y-2 ${!bellEnabled ? "opacity-50" : ""}`}>
//               <label
//                 htmlFor="daysBefore"
//                 className="text-sm font-semibold text-slate-700"
//               >
//                 Quando queres ser avisado?
//               </label>

//               <select
//                 id="daysBefore"
//                 value={daysBefore}
//                 onChange={(e) => setDaysBefore(e.target.value)}
//                 disabled={!bellEnabled}
//                 className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed"
//               >
//                 <option value="1">1 dia antes</option>
//                 <option value="3">3 dias antes</option>
//                 <option value="5">5 dias antes</option>
//               </select>

//               <p className="text-xs text-slate-400">
//                 Serás notificado {daysBefore} dia(s) antes da data da tarefa.
//               </p>
//             </div>

//             {/* Estado */}
//             <div className="rounded-xl bg-slate-50 p-4">
//               <p className="text-sm text-slate-600">
//                 {bellEnabled
//                   ? `O lembrete está ativado. Vais receber uma notificação ${daysBefore} dia(s) antes da tarefa.`
//                   : "Os lembretes estão desativados para esta tarefa."}
//               </p>
//             </div>

//             {/* Guardar */}
//             <div>
//               <button
//                 type="button"
//                 onClick={() => {
//                   updateTask(id, {
//                     isNotification: {
//                       bell: bellEnabled,
//                       daysBefore: Number(daysBefore),
//                     },
//                   })

//                   router.back()
//                 }}
//                 className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
//               >
//                 Salvar Alterações
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

"use client"

import { useState } from "react"
import {
  Bell,
  X,
  CalendarDays,
  Clock,
  BookOpen,
  Flag,
  CircleCheck,
  ListTodo,
  Repeat,
  Circle,
  Clock3,
  CheckCircle2,
  ArrowLeftRight,
} from "lucide-react"
import { useRouter } from "next/navigation"

import { useTasks } from "@/context/TasksContext"
import { Task } from "@/types/task"

type Tab = "details" | "reminders" | "tasks"

export default function TaskDetailsModal({
  id,
  userId,
}: {
  id: string
  userId: string
}) {
  const router = useRouter()

  const {
    tasks,
    getTaskById,
    getTestById,
    getClassroomById,
    getWorkById,
    getUnitById,
    updateTask,
    updateTest,
    updateWork,
    completeTask
  } = useTasks()

  // Procurar o evento em todas as categorias
  const event =
    getTaskById(id, userId) ??
    getTestById(id, userId) ??
    getClassroomById(id, userId) ??
    getWorkById(id, userId)

  const unit = event
    ? getUnitById(event.subject, userId)
    : undefined

  // Identificar o tipo de evento
  const eventType =
    event?.type === "task" ? "Tarefa" :
      event?.type === "test" ? "Teste" :
        event?.type === "classroom" ? "Aula" :
          event?.type === "work" ? "Trabalho" :
            "Evento"

  // Tarefas associadas ao trabalho
  const associatedTasks =
    event?.type === "work"
      ? tasks.filter(
        (task) =>
          task.userId === userId &&
          task.workId === event.id
      )
      : []

  const [activeTab, setActiveTab] = useState<Tab>("details")

  const bellEnabled =
    (event?.type === "task" ||
      event?.type === "work" ||
      event?.type === "test")
      ? event.isNotification.bell
      : false

  const [daysBefore, setDaysBefore] = useState(
    (event?.type === "task" ||
      event?.type === "work" ||
      event?.type === "test")
      ? event.isNotification.daysBefore.toString()
      : "1"
  )

  const priorityStyles = {
    "Muito urgente": "bg-red-50 text-red-700 border-red-100",
    "Urgente": "bg-amber-50 text-amber-700 border-amber-100",
    "Pouco urgente": "bg-emerald-50 text-emerald-700 border-emerald-100",
  };

  const statusStyles = {
    Pendente: "bg-slate-100 text-slate-700",
    "Em progresso": "bg-blue-50 text-blue-700",
    Concluída: "bg-green-50 text-green-700",
  }

  function formatDate(date: string) {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "pt-PT",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    )
  }

  function changeStatus(task: Task) {
    completeTask(task.id);
  }

  function getPriorityStyle(priority: string) {
    return priorityStyles[
      priority as keyof typeof priorityStyles
    ] ?? "border-slate-200 bg-slate-50 text-slate-600"
  }

  function getStatusStyle(status: string) {
    return statusStyles[
      status as keyof typeof statusStyles
    ] ?? "bg-slate-100 text-slate-600"
  }

  // Guardar lembretes
  function saveReminder() {

    const newBellState = bellEnabled;

    if (event?.type === "task") {
      updateTask(id, {
        isNotification: {
          bell: newBellState,
          daysBefore: Number(daysBefore),
        },
      })
    } else {
      if (event?.type === "test") {
        updateTest(id, userId, {
          isNotification: {
            bell: newBellState,
            daysBefore: Number(daysBefore),
          },
        })
      } else {
        if (event?.type === "work") {
          updateWork(id, userId, {
            isNotification: {
              bell: newBellState,
              daysBefore: Number(daysBefore),
            },
          })
        }
      }
    }

    router.back()
  }

  // Linha de informação
  function InfoRow({
    icon,
    label,
    value,
    color = "blue",
  }: {
    icon: React.ReactNode
    label: string
    value: React.ReactNode
    color?: "blue" | "purple" | "teal"
  }) {
    const colors = {
      blue: "bg-blue-50 text-blue-600",
      purple: "bg-purple-50 text-purple-600",
      teal: "bg-teal-50 text-teal-600",
    }

    return (
      <div className="flex items-start gap-3">
        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${colors[color]}`}>
          {icon}
        </div>

        <div>
          <p className="text-xs text-slate-400">{label}</p>
          <p className="text-sm font-medium text-slate-700">
            {value}
          </p>
        </div>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
        <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
          <h2 className="text-xl font-bold text-slate-800">
            Evento não encontrado
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Não foi possível encontrar este evento.
          </p>

          <button
            onClick={() => router.back()}
            className="cursor-pointer mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Voltar
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
    >
      <div
        className=" relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Cabeçalho */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Detalhes d' {eventType.toLowerCase()}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Consulta os detalhes do teu {eventType.toLowerCase()}.
            </p>
          </div>

          <button
            onClick={() => router.back()}
            aria-label="Fechar"
            className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex border-b border-slate-200">

          <button
            onClick={() => setActiveTab("details")}
            className={`cursor-pointer flex-1 border-b-2 px-3 py-3 text-sm font-medium transition-colors ${activeTab === "details"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-700"
              }`}
          >
            Detalhes
          </button>

          {/* Aba de tarefas associadas: apenas trabalhos */}
          {event.type === "work" && (
            <button
              onClick={() => setActiveTab("tasks")}
              className={`cursor-pointer flex-1 border-b-2 px-3 py-3 text-sm font-medium transition-colors ${activeTab === "tasks"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-700"
                }`}
            >
              Tarefas ({associatedTasks.length})
            </button>
          )}

          {/* Lembretes: apenas tarefas */}
          {["task", "work"].includes(event.type) && (
            <button
              onClick={() => setActiveTab("reminders")}
              className={`cursor-pointer flex-1 border-b-2 px-3 py-3 text-sm font-medium transition-colors ${activeTab === "reminders"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-slate-500 hover:text-slate-700"
                }`}
            >
              Lembretes
            </button>
          )}

        </div>

        {/* ================================================= */}
        {/* DETALHES */}
        {/* ================================================= */}
        {activeTab === "details" && (
          <div className="space-y-5">

            {/* TÍTULO - comum a todos */}
            <div>
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                Título
              </p>

              <h3 className="text-lg font-bold text-slate-800">
                {event.title}
              </h3>
            </div>

            {/* UNIDADE CURRICULAR - comum a todos */}
            <InfoRow
              icon={<BookOpen className="h-4 w-4" />}
              label="Unidade curricular"
              value={unit?.title ?? "Unidade curricular não encontrada"}
            />

            {/* ================= TAREFA ================= */}
            {event.type === "task" && (
              <>
                {(() => {
                  const work = event.workId
                    ? getWorkById(event.workId, userId)
                    : undefined

                  return (
                    <InfoRow
                      icon={<BookOpen className="h-4 w-4" />}
                      label="Trabalho associado"
                      color="purple"
                      value={work?.title ?? "Não tem nenhum trabalho associado"}
                    />
                  )
                })()}

                {/* Descrição */}
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                    Descrição
                  </p>

                  <div className="min-h-16 rounded-xl bg-slate-50 p-3">
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                      {event.description || "Sem descrição."}
                    </p>
                  </div>
                </div>

                <InfoRow
                  icon={<CalendarDays className="h-4 w-4" />}
                  label="Prazo"
                  value={formatDate(event.date)}
                />

                <InfoRow
                  icon={<Clock className="h-4 w-4" />}
                  label="Horário"
                  value={`${event.startTime} - ${event.endTime}`}
                />

                {/* Prioridade e estado */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <Flag className="h-4 w-4 text-slate-400" />
                      <p className="text-xs font-medium text-slate-400">
                        Prioridade
                      </p>
                    </div>

                    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getPriorityStyle(event.priority)}`}>
                      {event.priority}
                    </span>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <CircleCheck className="h-4 w-4 text-slate-400" />
                      <p className="text-xs font-medium text-slate-400">
                        Estado
                      </p>
                    </div>

                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(event.status)}`}>
                      {event.status}
                    </span>
                  </div>
                </div>
              </>
            )}

            {/* ================= TESTE ================= */}
            {event.type === "test" && (
              <>
                <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-blue-500">
                    Avaliação
                  </p>

                  <p className="mt-1 text-sm font-semibold text-blue-800">
                    Teste
                  </p>
                </div>

                <InfoRow
                  icon={<CalendarDays className="h-4 w-4" />}
                  label="Data do teste"
                  value={formatDate(event.date)}
                />

                <InfoRow
                  icon={<Clock className="h-4 w-4" />}
                  label="Horário do teste"
                  value={`${event.startTime} - ${event.endTime}`}
                />
              </>
            )}

            {/* ================= AULA ================= */}
            {event.type === "classroom" && (
              <>
                {/* Descrição */}
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                    Descrição
                  </p>

                  <div className="min-h-16 rounded-xl bg-slate-50 p-3">
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                      {event.description || "Sem descrição."}
                    </p>
                  </div>
                </div>

                <InfoRow
                  icon={<CalendarDays className="h-4 w-4" />}
                  label="Data da aula"
                  value={formatDate(event.date)}
                />

                <InfoRow
                  icon={<Clock className="h-4 w-4" />}
                  label="Horário"
                  value={`${event.startTime} - ${event.endTime}`}
                />

                {/* Repetição */}
                <div className="rounded-xl border border-teal-100 bg-teal-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-100 text-teal-700">
                      <Repeat className="h-4 w-4" />
                    </div>

                    <div>
                      <p className="text-xs text-teal-600">
                        Repetição semanal
                      </p>

                      <p className="text-sm font-semibold text-teal-800">
                        {event.recurrence?.enabled ? "Ativada" : "Não se repete"}
                      </p>
                    </div>
                  </div>

                  {event.recurrence?.enabled && event.days && (
                    <div className="mt-3 border-t border-teal-100 pt-3">
                      <p className="text-xs text-teal-600">
                        Dias da semana
                      </p>

                      <p className="mt-1 text-sm font-medium text-teal-800">
                        {event.days}
                      </p>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* ================= TRABALHO ================= */}
            {event.type === "work" && (
              <>
                {/* Descrição */}
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                    Descrição
                  </p>

                  <div className="min-h-16 rounded-xl bg-slate-50 p-3">
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                      {event.description || "Sem descrição."}
                    </p>
                  </div>
                </div>

                <InfoRow
                  icon={<CalendarDays className="h-4 w-4" />}
                  label="Prazo de entrega"
                  value={formatDate(event.date)}
                />

                <InfoRow
                  icon={<Clock className="h-4 w-4" />}
                  label="Horário"
                  value={`${event.startTime} - ${event.endTime}`}
                />

                {/* Prioridade e estado */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <Flag className="h-4 w-4 text-slate-400" />
                      <p className="text-xs font-medium text-slate-400">
                        Prioridade
                      </p>
                    </div>

                    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getPriorityStyle(event.priority)}`}>
                      {event.priority}
                    </span>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <CircleCheck className="h-4 w-4 text-slate-400" />
                      <p className="text-xs font-medium text-slate-400">
                        Estado
                      </p>
                    </div>

                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(event.status)}`}>
                      {event.status}
                    </span>
                  </div>
                </div>

                {/* Resumo das tarefas associadas */}
                <div className="rounded-xl border border-purple-100 bg-purple-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                      <ListTodo className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-xs text-purple-600">
                        Tarefas associadas
                      </p>

                      <p className="text-lg font-bold text-purple-800">
                        {associatedTasks.length}
                      </p>
                    </div>
                  </div>

                  <p className="mt-2 text-xs text-purple-700">
                    Tarefas relacionadas com este trabalho.
                  </p>
                </div>
              </>
            )}

          </div>
        )}

        {/* ================================================= */}
        {/* TAREFAS ASSOCIADAS AO TRABALHO */}
        {/* ================================================= */}
        {activeTab === "tasks" && event.type === "work" && (
          <div className="space-y-4">

            <div>
              <h3 className="text-sm font-semibold text-slate-800">
                Tarefas deste trabalho
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Lista das tarefas associadas a "{event.title}".
              </p>
            </div>

            {associatedTasks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
                <ListTodo className="mx-auto h-8 w-8 text-slate-300" />

                <p className="mt-3 text-sm font-medium text-slate-600">
                  Ainda não existem tarefas associadas.
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Quando associares tarefas a este trabalho, aparecerão aqui.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {associatedTasks.map((task) => (
                  <div
                    key={task.id}
                    className="rounded-xl border border-slate-200 p-4 transition-colors hover:bg-slate-50"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800">
                          {task.title}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {formatDate(task.date)}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {task.startTime} - {task.endTime}
                        </p>
                      </div>

                      <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusStyle(task.status)}`}>
                        {task.status}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${getPriorityStyle(task.priority)}`}>
                        {task.priority}
                      </span>
                      <button
                        aria-label="Atualizar estado"
                        onClick={(e) => {
                          e.stopPropagation();
                          changeStatus(task);
                        }}
                        className={`cursor-pointer inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer hover:shadow-sm ${task.status === "Pendente"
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
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================================================= */}
        {/* LEMBRETES - TAREFAS */}
        {/* ================================================= */}
        {activeTab === "reminders" &&
          ["task", "work"].includes(event.type) && (
            <div className="space-y-6">

              {/* Ativar lembrete */}
              <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Bell className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-800">
                      Notificação de lembrete
                    </p>

                    <p className="text-sm text-slate-500">
                      Recebe um aviso antes da tarefa.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={bellEnabled}
                  aria-label="Ativar ou desativar lembrete"
                  onClick={() => {
                    if (event.type === "task") {
                      updateTask(id, {
                        isNotification: {
                          bell: !bellEnabled,
                          daysBefore: Number(daysBefore),
                        },
                      })
                    } else if (event.type === "test") {
                      updateTest(id, userId, {
                        isNotification: {
                          bell: !bellEnabled,
                          daysBefore: Number(daysBefore),
                        },
                      })
                    } else if (event.type === "work") {
                      updateWork(id, userId, {
                        isNotification: {
                          bell: !bellEnabled,
                          daysBefore: Number(daysBefore),
                        },
                      })
                    }
                  }}
                  className={`cursor-pointer relative h-6 w-11 rounded-full transition-colors ${bellEnabled ? "bg-blue-600" : "bg-slate-300"
                    }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${bellEnabled ? "translate-x-0" : "-translate-x-5"
                      }`}
                  />
                </button>
              </div>

              {/* Antecedência */}
              <div className={`space-y-2 ${!bellEnabled ? "opacity-50" : ""}`}>
                <label
                  htmlFor="daysBefore"
                  className="text-sm font-semibold text-slate-700"
                >
                  Quando queres ser avisado?
                </label>

                <select
                  id="daysBefore"
                  value={daysBefore}
                  onChange={(e) => setDaysBefore(e.target.value)}
                  disabled={!bellEnabled}
                  className="cursor-pointer w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed"
                >
                  <option value="1">1 dia antes</option>
                  <option value="3">3 dias antes</option>
                  <option value="5">5 dias antes</option>
                </select>

                <p className="text-xs text-slate-400">
                  Serás notificado {daysBefore} dia(s) antes da data da tarefa.
                </p>
              </div>

              {/* Estado */}
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-sm text-slate-600">
                  {bellEnabled
                    ? `O lembrete está ativado. Vais receber uma notificação ${daysBefore} dia(s) antes da tarefa.`
                    : "Os lembretes estão desativados para esta tarefa."}
                </p>
              </div>

              {/* Guardar */}
              <button
                type="button"
                onClick={saveReminder}
                className="cursor-pointer w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Salvar Alterações
              </button>
            </div>
          )}

      </div>
    </div>
  )
}
