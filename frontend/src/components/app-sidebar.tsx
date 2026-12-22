
"use client"

import * as React from "react"
import { useEffect, useState } from "react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

import {
  BookOpen,
  MonitorActivity,
  CalendarDays,
  BellRing,
} from "lucide-react"

import { Logo } from "./Logo"
import { useTasks } from "@/context/TasksContext"

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {

  const [userId, setUserId] = useState("")

  const { c_units, getUserById, isLoading, notifications } = useTasks()

  // Obter o ID do utilizador apenas no cliente
  useEffect(() => {
    const storedUserId = localStorage.getItem("uniflow-auth") ?? ""
    setUserId(storedUserId)
  }, [])

  const user = !isLoading && userId
    ? getUserById(userId)
    : undefined



  const initial = (name: string) => {
    if (!name) return ""

    const names = name.trim().split(/\s+/)

    const firstName = names[0]
    const lastName = names.length > 1 ? names[names.length - 1] : ""

    return `${firstName[0]}${lastName ? lastName[0] : ""}`.toUpperCase()
  }

  const unreadNotifications = notifications.filter(
    (notification) => !notification.read
  ).length

  const data = {
    user: {
      name: user?.name ?? "",
      email: user?.email ?? "",
      avatar: initial(user?.name ?? ""),
    },

    teams: [
      {
        name: "UniFlow",
        logo: <img
          src="/favicon.ico"
          alt="UniFlow"
          className="size-8"
        />,
        plan: "O teu espaço académico",
      },
    ],

    navMain: [
      {
        title: "Início",
        url: `/${userId}/dashboard`,
        icon: <MonitorActivity />,
        isActive: false,
        type: "link",
      },
      {
        title: "Unidades curriculares",
        url: "#",
        icon: <BookOpen />,
        isActive: true,
        items: c_units,
        type: "select",
      },
      {
        title: "Calendário",
        url: `/${userId}/calendar`,
        icon: <CalendarDays />,
        isActive: false,
        type: "link",
      },
      {
        title: "Notificações",
        url: `/${userId}/notifications`,
        icon: (
          <span className="relative">
            <BellRing />

            {unreadNotifications > 0 && (
              <span className="
        absolute
        -right-1
        -top-1
        size-2
        rounded-full
        bg-red-500
        ring-2
        ring-background
      " />
            )}
          </span>
        ),
        isActive: false,
        type: "link",
      },
    ],


  }

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={data.navMain} userId={userId} />
        {/* <NavProjects projects={data.projects} /> */}
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
