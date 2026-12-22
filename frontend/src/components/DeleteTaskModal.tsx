'use client'

import { Trash2, X } from "lucide-react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useTasks } from "@/context/TasksContext";
import { toast } from "./ui/toast";
import { usePathname } from "next/navigation"

export default function DeleteTaskModal({ id, userId }: { id: string, userId: string }) {

  const { deleteTask, deleteClassroom, deleteTest, deleteWork, getTaskById,
    getTestById,
    getClassroomById,
    getWorkById, } = useTasks();

  const router = useRouter();

  const pathname = usePathname()

  const isWeekCalendar = pathname.includes("/calendar/week/")

   function showToast(type: any) {
    const idT = toast.add({
      title: `${type} eliminado`,
      description: `${type} ${id} eliminado`,
      actionProps: {
        // children: "Undo",
        onClick() {
          toast.close(idT)
        },
      },
    })
  }

  const oldTask =
    getTaskById(id, userId) ??
    getWorkById(id, userId) ??
    getClassroomById(id, userId) ??
    getTestById(id, userId)

  function remove() {
    if (!oldTask) return

    switch (oldTask.type) {
      case "task":
        deleteTask(id)
        break

      case "test":
        deleteTest(id, userId)
        break

      case "classroom":
        deleteClassroom(id, userId)
        break

      case "work":
        deleteWork(id, userId)
        break
    }
    showToast(oldTask.type)

    if (isWeekCalendar) {

    } else {
      router.back();
    }
  }


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        {/* Cabeçalho */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Eliminar tarefa
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Confirma se pretendes eliminar esta tarefa.
            </p>
          </div>

          <button
            aria-label="Fechar"
            className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-slate-100"
            onClick={() => router.back()}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="mb-6 rounded-xl border border-red-100 bg-red-50 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100">
              <Trash2 className="h-5 w-5 text-red-600" />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-800">
                Tens a certeza que pretendes eliminar esta tarefa?
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Esta ação é permanente e não poderá ser revertida.
              </p>
            </div>
          </div>
        </div>

        {/* Botões */}
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline"
            onClick={() => router.back()}
            className="cursor-pointer"
          >
            Cancelar
          </Button>

          <Button className="cursor-pointer bg-red-600 text-white hover:bg-red-700"
            onClick={() => remove()}
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Eliminar tarefa
          </Button>
        </div>

      </div>
    </div>
  )
}