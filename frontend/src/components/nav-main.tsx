"use client"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import { Unit } from "@/types/unit"
import { ChevronRightIcon, Plus, Trash2 } from "lucide-react"
import { Input } from "./ui/input"
import { useState } from "react"
import { useTasks } from "@/context/TasksContext"
import { Button } from "./ui/button"
import Link from "next/link"
import { toast } from "./ui/toast"
import { Task } from "@/types/task"
import { Badge } from "./ui/badge"

export function NavMain({
  items, userId
}: {
  items: {
    title: string
    url: string
    icon?: React.ReactNode
    isActive?: boolean
    items?: Unit[]
    type: string
  }[],
  userId: string
}) {
  const [showInput, setShowInput] = useState(false);
  const [unitName, setUnitName] = useState("");
  const { addUnit, deleteUnit, updateUnitColor, getTaskByIdUnit, getUnitById, notifications } = useTasks()

  const handleDeleteUnit = (idd: string) => {

    const taskByUnit = getTaskByIdUnit(idd, userId)

    console.log('taskByUnit', taskByUnit)

    const UC = getUnitById(idd, userId)

    const completedTask = taskByUnit?.filter((task: Task) => task.status == 'Concluída')

    if (taskByUnit?.length == 0 || taskByUnit?.length == completedTask?.length) {
      const id = toast.add({
        title: "Eliminar Unidade Curricular",
        description: (
          <>
            <span className="block">
              Tens a certeza que queres eliminar esta Unidade Curricular?
            </span>

            <span className="mt-3 flex justify-end gap-2">
              <Button
                className='cursor-pointer'
                variant="outline"
                size="sm"
                onClick={() => toast.close(id)}
              >
                Cancelar
              </Button>

              <Button
                className='cursor-pointer'
                variant="destructive"
                size="sm"
                onClick={() => {
                  deleteUnit(idd, userId)
                  toast.close(id)
                }}
              >
                Eliminar
              </Button>
            </span>
          </>
        ),
      })
    } else {
      toast.add({
        title: `Erro: eliminar UC ${UC?.title}`,
        description: 'Só pode eliminar, se as tarefas estiverem todas concluidas.'
      })
    }
  }

  const handleAddUnit = () => {
    const title = unitName.trim();

    if (!title) return;

    toast.add({
      title: "Nova Unidade Curricular criada",
      description: `${title} criada com sucesso.`
    })

    addUnit(title, userId);
    setUnitName("");
    setShowInput(false);
  };

  console.log({
    userId,
    notifications,
    notificationItem: items.find(
      (item) => item.title === "Notifications"
    ),
  })
  return (
    <SidebarGroup>
      {/* <SidebarGroupLabel>Platform</SidebarGroupLabel> */}
      <SidebarMenu>
        {items.map((item) => (
          item.type == 'select' ?
            <Collapsible
              key={item.title}
              defaultOpen={item.isActive}
              className="group/collapsible"
              render={<SidebarMenuItem />}
            >
              <CollapsibleTrigger
                render={<SidebarMenuButton tooltip={item.title} />}
                className='cursor-pointer'
              >
                {item.icon}
                <span>{item.title}</span>
                <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-open/collapsible:rotate-90" />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton
                        onClick={() => setShowInput((prev) => !prev)}
                        className="flex justify-between cursor-pointer"
                      >
                        <span>Adicionar UC</span>
                        <Plus />
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>

                    {showInput && (
                      <SidebarMenuSubItem>
                        <div className="flex gap-2 px-2 py-2 flex justify-center items-center">
                          <input
                            type="text"
                            placeholder="Nome da UC..."
                            value={unitName}
                            onChange={(e) => setUnitName(e.target.value)}
                            className="min-w-0 flex-1 rounded-md border px-2 py-2 text-sm"
                            onKeyDown={(e) => {
                              if (e.key === "Enter") handleAddUnit();
                            }}
                          />

                          <Button
                            size="icon"
                            variant="outline"
                            onClick={handleAddUnit}
                            disabled={!unitName.trim()}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </SidebarMenuSubItem>
                    )}
                  </SidebarMenuSub>
                  <SidebarMenuSub>
                    {item.items?.map((subItem) => (
                      <SidebarMenuSubItem
                        key={subItem.id}
                        className="flex items-center justify-between"
                      >
                        <SidebarMenuSubButton
                          render={<a href={subItem.url} />}
                          className="flex-1"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <input
                              type="color"
                              value={subItem.color}
                              onChange={(e) =>
                                updateUnitColor(subItem.id, e.target.value)
                              }
                              onClick={(e) => e.stopPropagation()}
                              className="size-3.5 cursor-pointer appearance-none rounded-full border-0 bg-transparent p-0 shrink-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0 [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-0"
                              title="Alterar cor"
                            />
                            <span className="truncate w-full">{subItem.title}</span>
                          </span>
                        </SidebarMenuSubButton>

                        <Button
                          className="cursor-pointer"
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteUnit(subItem.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </>
              </CollapsibleContent>
            </Collapsible>
            :
            <Collapsible
              key={item.title}
              defaultOpen={item.isActive}
              className="group/collapsible"
              render={<SidebarMenuItem />}
            >
              <SidebarMenuButton
                tooltip={item.title}
                className="cursor-pointer"
                render={<Link href={item.url} />}
              >
                {item.icon}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup >
  )
}
