// 'use client'
// import { Plus, X } from "lucide-react";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Task } from "@/types/task";
// import { Priority } from "@/types/priority";
// import { useTasks } from "@/context/TasksContext";
// import { toast } from "./ui/toast";


// export default function UpdateTaskModal({ id, userId }: { id: string, userId: string }) {

//   const { updateTask, getTaskById } = useTasks()

//   const router = useRouter();

//   const oldTask = getTaskById(id, userId)

//   const [form, setForm] = useState({
//     title: oldTask?.title,
//     subject: oldTask?.subject,
//     description: oldTask?.description,
//     date: oldTask?.date,
//     priority: oldTask?.priority,
//   });

//   function showToast() {
//       const idT = toast.add({
//          title: "Tarefa atualizada",
//         description: `tarefa ${id} atualizada`,
//         actionProps: {
//           // children: "Undo",
//           onClick() {
//             toast.close(idT)
//           },
//         },
//       })
//     }

//   function update(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault();

//     const newTask: Partial<Task> = {
//       ...form,
//       // status: "Pendente",
//     };

//     updateTask(id, newTask)

//     showToast()

//     setForm({
//       title: "",
//       subject: "",
//       description: "",
//       date: "",
//       priority: "Média",
//     });

//     router.back()

//   }


//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
//       <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
//         <div className="mb-6 flex items-center justify-between">
//           <div>
//             <h2 className="text-xl font-bold text-slate-800">
//               Atualizar tarefa
//             </h2>
//             <p className="mt-1 text-sm text-slate-500">
//               Atualiza a tarefa da tua lista.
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

//         <form onSubmit={update} className="space-y-4">
//           <div>
//             <label className="mb-1.5 block text-sm font-medium text-slate-700">
//               Nome da tarefa *
//             </label>
//             <Input
//               required
//               placeholder="Ex.: Preparar apresentação..."
//               value={form.title}
//               onChange={(e: any) =>
//                 setForm({ ...form, title: e.target.value })
//               }
//             />
//           </div>

//           <div>
//             <label className="mb-1.5 block text-sm font-medium text-slate-700">
//               Disciplina ou categoria *
//             </label>
//             <Input
//               required
//               placeholder="Ex.: Mineração de Dados"
//               value={form.subject}
//               onChange={(e: any) =>
//                 setForm({ ...form, subject: e.target.value })
//               }
//             />
//           </div>

//           <div>
//             <label className="mb-1.5 block text-sm font-medium text-slate-700">
//               Descrição
//             </label>
//             <textarea
//               rows={3}
//               placeholder="Adiciona alguns detalhes..."
//               value={form.description}
//               onChange={(e) =>
//                 setForm({ ...form, description: e.target.value })
//               }
//               className="w-full resize-none rounded-xl border border-slate-200 p-3 text-sm outline-none focus:ring-2 focus:ring-teal-600"
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-3">
//             <div>
//               <label className="mb-1.5 block text-sm font-medium text-slate-700">
//                 Prazo *
//               </label>
//               <Input
//                 required
//                 type="date"
//                 value={form.date}
//                 onChange={(e: any) =>
//                   setForm({ ...form, date: e.target.value })
//                 }
//               />
//             </div>

//             <div>
//               <label className="mb-1.5 block text-sm font-medium text-slate-700">
//                 Prioridade
//               </label>
//               <select
//                 value={form.priority}
//                 onChange={(e) =>
//                   setForm({
//                     ...form,
//                     priority: e.target.value as Priority,
//                   })
//                 }
//                 className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
//               >
//                 <option value="Alta">Alta</option>
//                 <option value="Média">Média</option>
//                 <option value="Baixa">Baixa</option>
//               </select>
//             </div>
//           </div>

//           <div className="flex justify-end gap-3 pt-3">
//             <Button
//               type="button"
//               variant="outline"
//               onClick={() => router.back()}
//             >
//               Cancelar
//             </Button>

//             <Button
//               type="submit"
//               className="bg-teal-700 hover:bg-teal-800"
//             >
//               <Plus className="mr-2 h-4 w-4" />
//               Atualizar tarefa
//             </Button>
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }


// 'use client'

// import { Plus, X } from "lucide-react"
// import { useState } from "react"
// import { useRouter } from "next/navigation"

// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Task } from "@/types/task"
// import { Priority } from "@/types/priority"
// import { useTasks } from "@/context/TasksContext"
// import { toast } from "./ui/toast"

// export default function UpdateTaskModal({
//   id,
//   userId
// }: {
//   id: string
//   userId: string
// }) {

//   const { updateTask, getTaskById, getClassroomById, getTestById, getWorkById, c_units, works } = useTasks()

//   const router = useRouter()

//   const oldTask =
//   getTaskById(id, userId) ??
//   getWorkById(id, userId) ??
//   getClassroomById(id, userId) ??
//   getTestById(id, userId)

// const [form, setForm] = useState({
//   title: oldTask?.title ?? "",
//   subject: oldTask?.subject ?? "",
//   description: oldTask && "description" in oldTask ? oldTask.description ?? "" : "",
//   date: oldTask?.date ?? "",
//   priority: (oldTask && "priority" in oldTask ? oldTask.priority : "Média") as Priority,
//   startTime: oldTask?.startTime ?? "",
//   endTime: oldTask?.endTime ?? "",
//   workId: oldTask && "workId" in oldTask ? oldTask.workId ?? "" : "",
// })

//   function showToast() {
//     const idT = toast.add({
//       title: "Tarefa atualizada",
//       description: `Tarefa ${id} atualizada`,
//       actionProps: {
//         onClick() {
//           toast.close(idT)
//         },
//       },
//     })
//   }

//   function update(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault()

//     if (form.startTime >= form.endTime) {
//       toast.add({
//         title: "Horário inválido",
//         description: "A hora de fim deve ser posterior à hora de início.",
//       })
//       return
//     }

//     const newTask: Partial<Task> = {
//       ...form,
//     }

//     updateTask(id, newTask)

//     showToast()

//     router.back()
//   }

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">

//       {/* Modal */}

//       {}
//       <div className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-xl">

//         {/* Cabeçalho fixo */}
//         <div className="shrink-0 p-6 pb-4 flex items-center justify-between">
//           <div>
//             <h2 className="text-xl font-bold text-slate-800">
//               Atualizar tarefa
//             </h2>
//             <p className="mt-1 text-sm text-slate-500">
//               Atualiza a tarefa da tua lista.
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

//         {/* Formulário com scroll */}
//         <form
//           onSubmit={update}
//           className="flex-1 overflow-y-auto space-y-4 px-6 pb-6"
//         >

//           {/* Nome */}
//           <div>
//             <label className="mb-1.5 block text-sm font-medium text-slate-700">
//               Nome da tarefa *
//             </label>

//             <Input
//               required
//               placeholder="Ex.: Preparar apresentação..."
//               value={form.title}
//               onChange={(e) =>
//                 setForm({ ...form, title: e.target.value })
//               }
//             />
//           </div>

//           {/* Disciplina */}
//           <div>
//             <label className="mb-1.5 block text-sm font-medium text-slate-700">
//               Disciplina ou categoria *
//             </label>

//             <select
//               required
//               value={form.subject}
//               onChange={(e) =>
//                 setForm({ ...form, subject: e.target.value })
//               }
//               className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
//             >
//               <option value="" disabled>
//                 Selecionar unidade curricular
//               </option>

//               {c_units
//                 .filter((unit) => unit.userId === userId)
//                 .map((unit) => (
//                   <option key={unit.id} value={unit.id}>
//                     {unit.title}
//                   </option>
//                 ))}
//             </select>
//           </div>


//           <div>
//             <label className="mb-1.5 block text-sm font-medium text-slate-700">
//               Associar a trabalho
//             </label>

//             <select
//               value={form.workId ?? ""}
//               onChange={(e) =>
//                 setForm({ ...form, workId: e.target.value })
//               }
//               className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
//             >
//               <option value="" disabled>
//                 Nenhum
//               </option>

//               {works
//                 .filter((work) => work.subject === form.subject)
//                 .map((work) => (
//                   <option key={work.id} value={work.id}>
//                     {work.title}
//                   </option>
//                 ))}
//             </select>
//           </div>


//           {/* Descrição */}
//           <div>
//             <label className="mb-1.5 block text-sm font-medium text-slate-700">
//               Descrição
//             </label>

//             <textarea
//               rows={3}
//               placeholder="Adiciona alguns detalhes..."
//               value={form.description}
//               onChange={(e) =>
//                 setForm({ ...form, description: e.target.value })
//               }
//               className="w-full resize-none rounded-xl border border-slate-200 p-3 text-sm outline-none focus:ring-2 focus:ring-teal-600"
//             />
//           </div>

//           {/* Data e prioridade */}
//           <div className="grid grid-cols-2 gap-3">
//             <div>
//               <label className="mb-1.5 block text-sm font-medium text-slate-700">
//                 Prazo *
//               </label>

//               <Input
//                 required
//                 type="date"
//                 value={form.date}
//                 onChange={(e) =>
//                   setForm({ ...form, date: e.target.value })
//                 }
//               />
//             </div>

//             <div>
//               <label className="mb-1.5 block text-sm font-medium text-slate-700">
//                 Prioridade
//               </label>

//               <select
//                 value={form.priority}
//                 onChange={(e) =>
//                   setForm({
//                     ...form,
//                     priority: e.target.value as Priority,
//                   })
//                 }
//                 className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
//               >
//                 <option value="Alta">Alta</option>
//                 <option value="Média">Média</option>
//                 <option value="Baixa">Baixa</option>
//               </select>
//             </div>
//           </div>

//           {/* Horários */}
//           <div>
//             <label className="mb-1.5 block text-sm font-medium text-slate-700">
//               Horário *
//             </label>

//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <label className="mb-1 block text-xs text-slate-500">
//                   Hora de início
//                 </label>

//                 <Input
//                   required
//                   type="time"
//                   value={form.startTime}
//                   onChange={(e) =>
//                     setForm({ ...form, startTime: e.target.value })
//                   }
//                 />
//               </div>

//               <div>
//                 <label className="mb-1 block text-xs text-slate-500">
//                   Hora de fim
//                 </label>

//                 <Input
//                   required
//                   type="time"
//                   min={form.startTime || undefined}
//                   value={form.endTime}
//                   onChange={(e) =>
//                     setForm({ ...form, endTime: e.target.value })
//                   }
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Botões */}
//           <div className="flex justify-end gap-3 pt-3">
//             <Button
//               type="button"
//               variant="outline"
//               onClick={() => router.back()}
//             >
//               Cancelar
//             </Button>

//             <Button
//               type="submit"
//               className="bg-teal-700 hover:bg-teal-800"
//             >
//               <Plus className="mr-2 h-4 w-4" />
//               Atualizar tarefa
//             </Button>
//           </div>

//         </form>
//       </div>
//     </div>
//   )
// }



'use client'

import { Plus, X } from "lucide-react"
import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Priority } from "@/types/priority"
import { useTasks } from "@/context/TasksContext"
import { toast } from "@/components/ui/toast"

type EventType = "Tarefa" | "Teste" | "Aula" | "Trabalho"

export default function UpdateTask({
  userId,
  id,
}: {
  userId: string
  id: string
}) {

  const {
    c_units,
    works,

    getTaskById,
    getTestById,
    getClassroomById,
    getWorkById,

    updateTask,
    updateTest,
    updateClassroom,
    updateWork,
  } = useTasks()

  const router = useRouter()

  // Identificar o evento
  const oldTask =
    getTaskById(id, userId) ??
    getWorkById(id, userId) ??
    getClassroomById(id, userId) ??
    getTestById(id, userId)

  console.log(oldTask)

  // Tipo do evento
  const eventType: EventType =
    oldTask?.type === "task" ? "Tarefa" :
      oldTask?.type === "test" ? "Teste" :
        oldTask?.type === "classroom" ? "Aula" :
          "Trabalho"

  // Campos específicos de cada evento
  const showDescription = eventType !== "Teste"
  const showPriority = eventType === "Tarefa" || eventType === "Trabalho"
  const showWork = eventType === "Tarefa"
  const showRepeat = eventType === "Aula"

  // Formulário inicial
  const [form, setForm] = useState({
    title: oldTask?.title ?? "",
    subject: oldTask?.subject ?? "",

    description:
      oldTask && "description" in oldTask
        ? oldTask.description ?? ""
        : "",

    date: oldTask?.date ?? "",

    priority:
      oldTask && "priority" in oldTask
        ? oldTask.priority
        : "Média" as Priority,

    startTime: oldTask?.startTime ?? "",
    endTime: oldTask?.endTime ?? "",

    workId:
      oldTask && "workId" in oldTask
        ? oldTask.workId ?? ""
        : "",

    repeat:
      oldTask && "repeat" in oldTask
        ? oldTask.repeat
        : false,

    days:
      oldTask && "days" in oldTask
        ? oldTask.days
        : "",
  })

  // Atualizar evento
  function update(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!oldTask) return

    if (!form.subject) {
      toast.add({
        title: "Seleciona uma unidade curricular",
      })
      return
    }

    if (!form.startTime || !form.endTime) {
      toast.add({
        title: "Define a hora de início e de fim",
      })
      return
    }

    if (form.endTime <= form.startTime) {
      toast.add({
        title: "A hora de fim deve ser posterior à hora de início",
      })
      return
    }

    const eventHours = {
      startTime: form.startTime,
      endTime: form.endTime,
    }

    switch (oldTask.type) {

      // TAREFA
      case "task":
        updateTask(oldTask.id, {
          title: form.title,
          subject: form.subject,
          description: form.description,
          date: form.date,
          priority: form.priority,
          workId: form.workId,
          ...eventHours,
        })
        break

      // TESTE
      case "test":
        updateTest(oldTask.id, userId, {
          title: form.title,
          subject: form.subject,
          date: form.date,
          ...eventHours,
        })
        break

      // AULA
      case "classroom":
        updateClassroom(oldTask.id, userId, {
          title: form.title,
          subject: form.subject,
          description: form.description,
          date: form.date,
          repeat: form.repeat,
          days: form.repeat ? form.days : "",
          ...eventHours,
        })
        break

      // TRABALHO
      case "work":
        updateWork(oldTask.id, userId, {
          title: form.title,
          subject: form.subject,
          description: form.description,
          date: form.date,
          priority: form.priority,
          ...eventHours,
        })
        break
    }

    // Notificação
    toast.add({
      title: `${eventType} atualizado com sucesso`,
      description: `Data: ${form.date}`,
    })

    router.back()
  }

  // Evento não encontrado
  if (!oldTask) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
        <div className="rounded-2xl bg-white p-6 shadow-xl">
          <p className="text-slate-700">
            Não foi possível encontrar este evento.
          </p>

          <Button
            className="mt-4 cursor-pointer"
            onClick={() => router.back()}
          >
            Voltar
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">

      <div className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-2xl bg-white shadow-xl">

        {/* Cabeçalho */}
        <div className="flex shrink-0 items-center justify-between p-6 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Atualizar {eventType.toLowerCase()}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Atualiza os dados do evento no teu calendário.
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Fechar"
            className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={update}
          className="flex-1 space-y-4 overflow-y-auto px-6 pb-6"
        >

          {/* ================================================== */}
          {/* TAREFA */}
          {/* ================================================== */}
          {oldTask.type === "task" && (
            <>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Nome da tarefa *
                </label>
                <Input
                  required
                  placeholder="Ex.: Estudar algoritmos..."
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Unidade curricular *
                </label>
                <select
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      subject: e.target.value,
                      workId: "",
                    })
                  }
                  className="cursor-pointer h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                >
                  <option value="" disabled>Selecionar unidade curricular</option>
                  {c_units
                    .filter((unit) => unit.userId === userId)
                    .map((unit) => (
                      <option key={unit.id} value={unit.id}>
                        {unit.title}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Trabalho associado
                </label>
                <select
                  value={form.workId}
                  onChange={(e) =>
                    setForm({ ...form, workId: e.target.value })
                  }
                  className="cursor-pointer h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                >
                  <option value="">Nenhum</option>
                  {works
                    .filter(
                      (work) =>
                        work.userId === userId &&
                        work.subject === form.subject
                    )
                    .map((work) => (
                      <option key={work.id} value={work.id}>
                        {work.title}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Descrição
                </label>
                <textarea
                  rows={3}
                  placeholder="Adiciona alguns detalhes..."
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full resize-none rounded-xl border border-slate-200 p-3 text-sm outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Prazo *
                  </label>
                  <Input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) =>
                      setForm({ ...form, date: e.target.value })
                    }
                    className="cursor-pointer"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Prioridade
                  </label>
                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        priority: e.target.value as Priority,
                      })
                    }
                    className="cursor-pointer h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                  >
                    <option value="Muito urgente">Muito urgente</option>
                    <option value="Urgente">Urgente</option>
                    <option value="Pouco urgente">Pouco urgente</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 space-y-3">
                <p className="text-sm font-medium text-slate-700">
                  Horário da tarefa
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs text-slate-500">
                      Início *
                    </label>
                    <Input
                      required
                      type="time"
                      value={form.startTime}
                      onChange={(e) =>
                        setForm({ ...form, startTime: e.target.value })
                      }
                      className="cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs text-slate-500">
                      Fim *
                    </label>
                    <Input
                      required
                      type="time"
                      min={form.startTime || undefined}
                      value={form.endTime}
                      onChange={(e) =>
                        setForm({ ...form, endTime: e.target.value })
                      }
                      className="cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ================================================== */}
          {/* TESTE */}
          {/* ================================================== */}
          {oldTask.type === "test" && (
            <>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Nome do teste *
                </label>
                <Input
                  required
                  placeholder="Ex.: Teste de Inteligência Artificial..."
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Unidade curricular *
                </label>
                <select
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  className="cursor-pointer h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                >
                  <option value="" disabled>Selecionar unidade curricular</option>
                  {c_units
                    .filter((unit) => unit.userId === userId)
                    .map((unit) => (
                      <option key={unit.id} value={unit.id}>
                        {unit.title}
                      </option>
                    ))}
                </select>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 space-y-3">
                <p className="text-sm font-medium text-slate-700">
                  Data e horário do teste
                </p>

                <div>
                  <label className="mb-1.5 block text-sm text-slate-500">
                    Data do teste *
                  </label>
                  <Input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) =>
                      setForm({ ...form, date: e.target.value })
                    }
                    className="cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs text-slate-500">
                      Hora de início *
                    </label>
                    <Input
                      required
                      type="time"
                      value={form.startTime}
                      onChange={(e) =>
                        setForm({ ...form, startTime: e.target.value })
                      }
                      className="cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs text-slate-500">
                      Hora de fim *
                    </label>
                    <Input
                      required
                      type="time"
                      min={form.startTime || undefined}
                      value={form.endTime}
                      onChange={(e) =>
                        setForm({ ...form, endTime: e.target.value })
                      }
                      className="cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ================================================== */}
          {/* AULA */}
          {/* ================================================== */}
          {oldTask.type === "classroom" && (
            <>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Nome da aula *
                </label>
                <Input
                  required
                  placeholder="Ex.: Aula de Bases de Dados..."
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Unidade curricular *
                </label>
                <select
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  className="cursor-pointer h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                >
                  <option value="" disabled>Selecionar unidade curricular</option>
                  {c_units
                    .filter((unit) => unit.userId === userId)
                    .map((unit) => (
                      <option key={unit.id} value={unit.id}>
                        {unit.title}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Descrição
                </label>
                <textarea
                  rows={2}
                  placeholder="Adiciona informações sobre a aula..."
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full resize-none rounded-xl border border-slate-200 p-3 text-sm outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div className="rounded-xl border border-slate-200 p-4 space-y-3">
                <p className="text-sm font-medium text-slate-700">
                  Agendamento da aula
                </p>

                <div>
                  <label className="mb-1.5 block text-sm text-slate-500">
                    Data da aula *
                  </label>
                  <Input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) =>
                      setForm({ ...form, date: e.target.value })
                    }
                    className="cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs text-slate-500">
                      Hora de início *
                    </label>
                    <Input
                      required
                      type="time"
                      value={form.startTime}
                      onChange={(e) =>
                        setForm({ ...form, startTime: e.target.value })
                      }
                      className="cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs text-slate-500">
                      Hora de fim *
                    </label>
                    <Input
                      required
                      type="time"
                      min={form.startTime || undefined}
                      value={form.endTime}
                      onChange={(e) =>
                        setForm({ ...form, endTime: e.target.value })
                      }
                      className="cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 space-y-3">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.repeat}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        repeat: e.target.checked,
                        days: e.target.checked ? form.days : "",
                      })
                    }
                    className="cursor-pointer h-4 w-4 accent-teal-700"
                  />
                  Aula com repetição semanal
                </label>

                {form.repeat && (
                  <div>
                    <label className="mb-1.5 block text-sm text-slate-700">
                      Dias da semana
                    </label>
                    <Input
                      placeholder="Ex.: Segunda, Quarta"
                      value={form.days}
                      onChange={(e) =>
                        setForm({ ...form, days: e.target.value })
                      }
                    />
                  </div>
                )}
              </div>
            </>
          )}

          {/* ================================================== */}
          {/* TRABALHO */}
          {/* ================================================== */}
          {oldTask.type === "work" && (
            <>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Nome do trabalho *
                </label>
                <Input
                  required
                  placeholder="Ex.: Projeto de grupo..."
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Unidade curricular *
                </label>
                <select
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  className="cursor-pointer h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                >
                  <option value="" disabled>Selecionar unidade curricular</option>
                  {c_units
                    .filter((unit) => unit.userId === userId)
                    .map((unit) => (
                      <option key={unit.id} value={unit.id}>
                        {unit.title}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Descrição do trabalho
                </label>
                <textarea
                  rows={3}
                  placeholder="Adiciona detalhes sobre o trabalho..."
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full resize-none rounded-xl border border-slate-200 p-3 text-sm outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Prazo de entrega *
                  </label>
                  <Input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) =>
                      setForm({ ...form, date: e.target.value })
                    }
                    className="cursor-pointer"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Prioridade
                  </label>
                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        priority: e.target.value as Priority,
                      })
                    }
                    className="cursor-pointer h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
                  >
                    <option value="Muito urgente">Muito urgente</option>
                    <option value="Urgente">Urgente</option>
                    <option value="Pouco urgente">Pouco urgente</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 space-y-3">
                <p className="text-sm font-medium text-slate-700">
                  Horário de trabalho
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs text-slate-500">
                      Início *
                    </label>
                    <Input
                      required
                      type="time"
                      value={form.startTime}
                      onChange={(e) =>
                        setForm({ ...form, startTime: e.target.value })
                      }
                      className="cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs text-slate-500">
                      Fim *
                    </label>
                    <Input
                      required
                      type="time"
                      min={form.startTime || undefined}
                      value={form.endTime}
                      onChange={(e) =>
                        setForm({ ...form, endTime: e.target.value })
                      }
                      className="cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Botões */}
          <div className="flex justify-end gap-3 pt-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              className="cursor-pointer"
            >
              Cancelar
            </Button>

            <Button
              type="submit"
              className="cursor-pointer bg-teal-700 text-white hover:bg-teal-800"
            >
              <Plus className="mr-2 h-4 w-4" />
              Atualizar {eventType.toLowerCase()}
            </Button>
          </div>

        </form>
      </div>
    </div>
  )

}
