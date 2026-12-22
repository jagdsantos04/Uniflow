// // 'use client'
// // import { ChevronDown, Plus, X } from "lucide-react";
// // import { useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { Input } from "@/components/ui/input";
// // import { Button } from "@/components/ui/button";
// // import { Task } from "@/types/task";
// // import { Priority } from "@/types/priority";
// // import { useTasks } from "@/context/TasksContext";
// // import { toast } from "@/components/ui/toast"

// // export default function PageNewTask({userId} : { userId: string}) {

// //   const { addTask, c_units, getUnitByName, getUnitById } = useTasks()

// //   const router = useRouter();

// //   const [form, setForm] = useState({
// //     title: "",
// //     subject: "",
// //     description: "",
// //     date: "",
// //     priority: "Média" as Priority,
// //   });

// //   function showToast(newTask: Partial<Task>) {
// //     const id = toast.add({
// //       title: "Nova tarefa criada",
// //       description: `criada em: ${newTask.date}`,
// //       actionProps: {
// //         // children: "Undo",
// //         onClick() {
// //           toast.close(id)
// //         },
// //       },
// //     })
// //   }

// //   function add(e: React.FormEvent<HTMLFormElement>) {
// //     e.preventDefault();

// //     const newTask: Omit<Task, 'id' | 'status' | 'userId'> = {
// //       ...form,
// //     };

// //     console.log(newTask)

// //     addTask(newTask, userId)

// //     showToast(newTask)

// //     setForm({
// //       title: "",
// //       subject: "",
// //       description: "",
// //       date: "",
// //       priority: "Média",
// //     });

// //     router.back()

// //   }


// //   return (
// //     <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
// //       <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
// //         <div className="mb-6 flex items-center justify-between">
// //           <div>
// //             <h2 className="text-xl font-bold text-slate-800">
// //               Nova tarefa
// //             </h2>
// //             <p className="mt-1 text-sm text-slate-500">
// //               Adiciona uma nova tarefa à tua lista.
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

// //         <form onSubmit={add} className="space-y-4">
// //           <div>
// //             <label className="mb-1.5 block text-sm font-medium text-slate-700">
// //               Nome da tarefa *
// //             </label>
// //             <Input
// //               required
// //               placeholder="Ex.: Preparar apresentação..."
// //               value={form.title}
// //               onChange={(e: any) =>
// //                 setForm({ ...form, title: e.target.value })
// //               }
// //             />
// //           </div>

// //           <div>
// //             <label className="mb-1.5 block text-sm font-medium text-slate-700">
// //               Disciplina ou categoria *
// //             </label>
// //             <select
// //               value={getUnitById(form.subject, userId)?.title ?? ''}
// //               // onChange={(e) =>
// //               //   setForm({
// //               //     ...form,
// //               //     priority: e.target.value as Priority,
// //               //   })
// //               // }
// //               onChange={(e: any) =>
// //                 setForm({ ...form, subject: getUnitByName(e.target.value, userId)?.id || '' })
// //               }
// //               className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
// //             >
// //               <option value="" disabled>
// //                 Selecionar unidade curricular
// //               </option>
// //               {c_units.map((unit, index) => (
// //                 <option key={index} value={`${unit.title}`}>{unit.title}</option>
// //               ))}
// //             </select>
// //             {/* <Input
// //               required
// //               placeholder="Ex.: Mineração de Dados"
// //               value={form.subject}
// //               onChange={(e: any) =>
// //                 setForm({ ...form, subject: e.target.value })
// //               }
// //             /> */}
// //           </div>

// //           <div>
// //             <label className="mb-1.5 block text-sm font-medium text-slate-700">
// //               Descrição
// //             </label>
// //             <textarea
// //               rows={3}
// //               placeholder="Adiciona alguns detalhes..."
// //               value={form.description}
// //               onChange={(e) =>
// //                 setForm({ ...form, description: e.target.value })
// //               }
// //               className="w-full resize-none rounded-xl border border-slate-200 p-3 text-sm outline-none focus:ring-2 focus:ring-teal-600"
// //             />
// //           </div>

// //           <div className="grid grid-cols-2 gap-3">
// //             <div>
// //               <label className="mb-1.5 block text-sm font-medium text-slate-700">
// //                 Prazo *
// //               </label>
// //               <Input
// //                 required
// //                 type="date"
// //                 value={form.date}
// //                 onChange={(e: any) =>
// //                   setForm({ ...form, date: e.target.value })
// //                 }
// //               />
// //             </div>

// //             <div>
// //               <label className="mb-1.5 block text-sm font-medium text-slate-700">
// //                 Prioridade
// //               </label>
// //               <select
// //                 value={form.priority}
// //                 onChange={(e) =>
// //                   setForm({
// //                     ...form,
// //                     priority: e.target.value as Priority,
// //                   })
// //                 }
// //                 className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
// //               >
// //                 <option value="Alta">Alta</option>
// //                 <option value="Média">Média</option>
// //                 <option value="Baixa">Baixa</option>
// //               </select>
// //             </div>
// //           </div>

// //           <div className="flex justify-end gap-3 pt-3">
// //             <Button
// //               type="button"
// //               variant="outline"
// //               onClick={() => router.back()}
// //             >
// //               Cancelar
// //             </Button>

// //             <Button
// //               type="submit"
// //               className="bg-teal-700 hover:bg-teal-800"
// //             >
// //               <Plus className="mr-2 h-4 w-4" />
// //               Criar tarefa
// //             </Button>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   )
// // }

// 'use client'

// import { Plus, X } from "lucide-react"
// import { useState, type FormEvent } from "react"
// import { useRouter } from "next/navigation"

// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Priority } from "@/types/priority"
// import { useTasks } from "@/context/TasksContext"
// import { toast } from "@/components/ui/toast"

// type EventType = "Tarefa" | "Teste" | "Aula" | "Trabalho"

// export default function PageNewTask({ userId }: { userId: string }) {

//   const {
//     addTask,
//     addTest,
//     addClassroom,
//     addWork,
//     c_units,
//   } = useTasks()

//   const router = useRouter()

//   const [eventType, setEventType] = useState<EventType>("Tarefa")

//   const initialForm = {
//     title: "",
//     subject: "",
//     description: "",
//     date: "",
//     priority: "Média" as Priority,
//     repeat: false,
//     days: "",
//   }

//   const [form, setForm] = useState(initialForm)

//   function showToast(type: EventType, date: string) {
//     const id = toast.add({
//       title: `${type} criado${type === "Aula" ? "a" : "o"} com sucesso`,
//       description: `Data: ${date}`,
//       actionProps: {
//         onClick() {
//           toast.close(id)
//         },
//       },
//     })
//   }

//   function add(e: FormEvent<HTMLFormElement>) {
//     e.preventDefault()

//     if (!form.subject) {
//       toast.add({
//         title: "Seleciona uma unidade curricular",
//       })
//       return
//     }

//     switch (eventType) {
//       case "Tarefa":
//         addTask({
//           title: form.title,
//           subject: form.subject,
//           description: form.description,
//           date: form.date,
//           priority: form.priority,
//         }, userId)
//         break

//       case "Teste":
//         addTest({
//           title: form.title,
//           subject: form.subject,
//           date: form.date,
//           userId,
//         })
//         break

//       case "Aula":
//         addClassroom({
//           title: form.title,
//           subject: form.subject,
//           description: form.description,
//           date: form.date,
//           repeat: form.repeat,
//           days: form.days,
//           userId,
//         })
//         break

//       case "Trabalho":
//         addWork({
//           title: form.title,
//           subject: form.subject,
//           description: form.description,
//           date: form.date,
//           priority: form.priority,
//           status: "Pendente",
//           tasks: [],
//           userId,
//         })
//         break
//     }

//     showToast(eventType, form.date)
//     setForm(initialForm)
//     setEventType("Tarefa")
//     router.back()
//   }

//   const showDescription = ["Tarefa", "Aula", "Trabalho"].includes(eventType)
//   const showPriority = ["Tarefa", "Trabalho"].includes(eventType)

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
//       <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

//         <div className="mb-6 flex items-center justify-between">
//           <div>
//             <h2 className="text-xl font-bold text-slate-800">
//               Novo evento
//             </h2>
//             <p className="mt-1 text-sm text-slate-500">
//               Adiciona um novo evento ao teu calendário.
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

//         <form onSubmit={add} className="space-y-4">

//           {/* Tipo de evento */}
//           <div>
//             <label className="mb-1.5 block text-sm font-medium text-slate-700">
//               Tipo de evento *
//             </label>

//             <select
//               value={eventType}
//               onChange={(e) => setEventType(e.target.value as EventType)}
//               className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
//             >
//               <option value="Tarefa">Tarefa</option>
//               <option value="Teste">Teste</option>
//               <option value="Aula">Aula</option>
//               <option value="Trabalho">Trabalho</option>
//             </select>
//           </div>

//           {/* Título */}
//           <div>
//             <label className="mb-1.5 block text-sm font-medium text-slate-700">
//               Nome *
//             </label>

//             <Input
//               required
//               placeholder={
//                 eventType === "Tarefa"
//                   ? "Ex.: Preparar apresentação..."
//                   : eventType === "Teste"
//                     ? "Ex.: Teste de Mineração de Dados..."
//                     : eventType === "Aula"
//                       ? "Ex.: Aula de Mineração de Dados..."
//                       : "Ex.: Projeto de grupo..."
//               }
//               value={form.title}
//               onChange={(e) =>
//                 setForm({ ...form, title: e.target.value })
//               }
//             />
//           </div>

//           {/* Unidade curricular */}
//           <div>
//             <label className="mb-1.5 block text-sm font-medium text-slate-700">
//               Unidade curricular *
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

//           {/* Descrição */}
//           {showDescription && (
//             <div>
//               <label className="mb-1.5 block text-sm font-medium text-slate-700">
//                 Descrição
//               </label>

//               <textarea
//                 rows={3}
//                 placeholder="Adiciona alguns detalhes..."
//                 value={form.description}
//                 onChange={(e) =>
//                   setForm({ ...form, description: e.target.value })
//                 }
//                 className="w-full resize-none rounded-xl border border-slate-200 p-3 text-sm outline-none focus:ring-2 focus:ring-teal-600"
//               />
//             </div>
//           )}

//           {/* Data e prioridade */}
//           <div className={`grid ${showPriority ? "grid-cols-2" : "grid-cols-1"} gap-3`}>
//             <div>
//               <label className="mb-1.5 block text-sm font-medium text-slate-700">
//                 {eventType === "Teste" ? "Data do teste *" : eventType === "Aula" ? "Data da aula *" : "Prazo *"}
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

//             {showPriority && (
//               <div>
//                 <label className="mb-1.5 block text-sm font-medium text-slate-700">
//                   Prioridade
//                 </label>

//                 <select
//                   value={form.priority}
//                   onChange={(e) =>
//                     setForm({
//                       ...form,
//                       priority: e.target.value as Priority,
//                     })
//                   }
//                   className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
//                 >
//                   <option value="Alta">Alta</option>
//                   <option value="Média">Média</option>
//                   <option value="Baixa">Baixa</option>
//                 </select>
//               </div>
//             )}
//           </div>

//           {/* Opções específicas de aula */}
//           {eventType === "Aula" && (
//             <div className="space-y-3">
//               <label className="flex items-center gap-2 text-sm text-slate-700">
//                 <input
//                   type="checkbox"
//                   checked={form.repeat}
//                   onChange={(e) =>
//                     setForm({
//                       ...form,
//                       repeat: e.target.checked,
//                       days: e.target.checked ? form.days : "",
//                     })
//                   }
//                   className="h-4 w-4 accent-teal-700"
//                 />
//                 Aula com repetição semanal
//               </label>

//               {form.repeat && (
//                 <div>
//                   <label className="mb-1.5 block text-sm font-medium text-slate-700">
//                     Dias da semana
//                   </label>

//                   <Input
//                     placeholder="Ex.: Segunda, Quarta"
//                     value={form.days}
//                     onChange={(e) =>
//                       setForm({ ...form, days: e.target.value })
//                     }
//                   />
//                 </div>
//               )}
//             </div>
//           )}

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
//               Criar {eventType.toLowerCase()}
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

export default function PageNewTask({ userId }: { userId: string }) {

  const {
    addTask,
    addTest,
    addClassroom,
    addWork,
    getWorkById,
    c_units,
    works
  } = useTasks()

  const router = useRouter()

  const [eventType, setEventType] = useState<EventType>("Tarefa")

  const initialForm = {
    title: "",
    subject: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    priority: "Urgente" as Priority,
    repeat: false,
    days: "",
    workId: ""
  }

  const [form, setForm] = useState(initialForm)

  function showToast(type: EventType, date: string) {
    const id = toast.add({
      title: `${type} criado${type === "Aula" ? "a" : "o"} com sucesso`,
      description: `Data: ${date}`,
      actionProps: {
        onClick() {
          toast.close(id)
        },
      },
    })
  }

  function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!form.subject) {
      toast.add({
        title: "Seleciona uma unidade curricular",
      })
      return
    }

    // Validar horas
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

    switch (eventType) {

      case "Tarefa":
        addTask({
          title: form.title,
          subject: form.subject,
          description: form.description,
          date: form.date,
          priority: form.priority,
          workId: form.workId,
          ...eventHours,
        }, userId)
        break

      case "Teste":
        addTest({
          title: form.title,
          subject: form.subject,
          date: form.date,
          userId,
          ...eventHours,
        })
        break

      case "Aula":
        addClassroom({
          title: form.title,
          subject: form.subject,
          description: form.description,
          date: form.date,
          repeat: form.repeat,
          days: form.days,
          userId,
          ...eventHours,
        })
        break

      case "Trabalho":
        addWork({
          title: form.title,
          subject: form.subject,
          description: form.description,
          date: form.date,
          priority: form.priority,
          status: "Pendente",
          userId,
          ...eventHours,
        })
        break
    }

    showToast(eventType, form.date)

    setForm(initialForm)
    setEventType("Tarefa")

    router.back()
  }

  const showDescription = ["Tarefa", "Aula", "Trabalho"].includes(eventType)
  const showPriority = ["Tarefa", "Trabalho"].includes(eventType)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">

      <div className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-xl">

        {/* Cabeçalho */}
        <div className="shrink-0 p-6 pb-4 flex items-center justify-between">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Novo evento
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Adiciona um novo evento ao teu calendário.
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

        <form
          onSubmit={add}
          className="flex-1 overflow-y-auto space-y-4 px-6 pb-6"
        >

          {/* Tipo de evento */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Tipo de evento *
            </label>

            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value as EventType)}
              className="cursor-pointer h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
            >
              <option value="Tarefa">Tarefa</option>
              <option value="Teste">Teste</option>
              <option value="Aula">Aula</option>
              <option value="Trabalho">Trabalho</option>
            </select>
          </div>

          {/* Título */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Nome *
            </label>

            <Input
              required
              placeholder={
                eventType === "Tarefa"
                  ? "Ex.: Preparar apresentação..."
                  : eventType === "Teste"
                    ? "Ex.: Teste de Mineração de Dados..."
                    : eventType === "Aula"
                      ? "Ex.: Aula de Mineração de Dados..."
                      : "Ex.: Projeto de grupo..."
              }
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />
          </div>

          {/* Unidade curricular */}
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
              <option value="" disabled>
                Selecionar unidade curricular
              </option>

              {c_units
                .filter((unit) => unit.userId === userId)
                .map((unit) => (
                  <option key={unit.id} value={unit.id}>
                    {unit.title}
                  </option>
                ))}
            </select>
          </div>

          {/* Trabalho associado */}
          {eventType === "Tarefa" && form.subject && (
            <div>
              <label className="cursor-pointer mb-1.5 block text-sm font-medium text-slate-700">
                Associar a trabalho
              </label>

              <select
                value={form.workId ?? ""}
                onChange={(e) =>
                  setForm({ ...form, workId: e.target.value })
                }
                className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-sm"
              >
                <option value="" disabled>
                  Nenhum
                </option>

                {works
                  .filter((work) => work.subject === form.subject)
                  .map((work) => (
                    <option key={work.id} value={work.id}>
                      {work.title}
                    </option>
                  ))}
              </select>

              <p className="mt-1 text-xs text-slate-500">
                Associa esta tarefa a um trabalho da unidade curricular selecionada.
              </p>
            </div>
          )}

          {/* Descrição */}
          {showDescription && (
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
          )}

          {/* Data e prioridade */}
          <div className={`grid ${showPriority ? "grid-cols-2" : "grid-cols-1"} gap-3`}>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                {eventType === "Teste"
                  ? "Data do teste *"
                  : eventType === "Aula"
                    ? "Data da aula *"
                    : "Prazo *"}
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

            {showPriority && (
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
            )}

          </div>

          {/* Horário */}
          <div className="space-y-2">

            <label className="block text-sm font-medium text-slate-700">
              Horário *
            </label>

            <div className="grid grid-cols-2 gap-3">

              <div>
                <label className="mb-1.5 block text-xs text-slate-500">
                  Hora de início
                </label>

                <Input
                  required
                  type="time"
                  value={form.startTime}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      startTime: e.target.value,
                    })
                  }
                  className="cursor-pointer"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-slate-500">
                  Hora de fim
                </label>

                <Input
                  required
                  type="time"
                  value={form.endTime}
                  min={form.startTime || undefined}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      endTime: e.target.value,
                    })
                  }
                  className="cursor-pointer"
                />
              </div>

            </div>

            <p className="text-xs text-slate-500">
              Define o intervalo de tempo do evento.
            </p>

          </div>

          {/* Opções específicas de aula */}
          {eventType === "Aula" && (
            <div className="space-y-3">

              <label className="flex items-center gap-2 text-sm text-slate-700">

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
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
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
              Criar {eventType.toLowerCase()}
            </Button>

          </div>

        </form>

      </div>
    </div>
  )
}
