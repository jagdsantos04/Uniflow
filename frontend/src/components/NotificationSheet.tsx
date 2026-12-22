
// "use client"

// import { Bell, Check, CheckCheck, Circle, X } from "lucide-react"
// import { format, parseISO } from "date-fns"
// import { pt } from "date-fns/locale"

// import {
//   Sheet,
//   SheetContent,
//   SheetDescription,
//   SheetHeader,
//   SheetTitle,
// } from "@/components/ui/sheet"

// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"
// import { ScrollArea } from "@/components/ui/scroll-area"
// import { Separator } from "@/components/ui/separator"
// import { useTasks } from "@/context/TasksContext"
// import { useRouter } from "next/navigation"

// export interface Notification {
//   id: string
//   title: string
//   message: string
//   createdAt: string
//   read: boolean
// }

// interface NotificationSheetProps {
//   open: boolean
//   userId: string
// }

// export function NotificationSheet({
//   open,
//   userId
// }: NotificationSheetProps) {
//   const { markAsRead, markAllAsRead, notifications, deleteNotification } = useTasks()
//   const router = useRouter()

//   const unreadCount = notifications.filter(
//     (notification) => !notification.read
//   ).length

//   const handleDelete = (notification: Notification) => {
//     deleteNotification(notification.id)
//   }

//   return (
//     <Sheet open={open} onOpenChange={() => { router.back() }}>
//       <SheetContent side="right" className="w-full sm:max-w-md">

//         <SheetHeader>
//           <div className="flex items-center gap-2">
//             <SheetTitle>Notificações</SheetTitle>

//             {unreadCount > 0 && (
//               <Badge variant="destructive">
//                 {unreadCount}
//               </Badge>
//             )}
//           </div>

//           <SheetDescription>
//             Consulta as tuas notificações e acompanha as tarefas.
//           </SheetDescription>
//         </SheetHeader>

//         <div className="px-4">

//           <div className="flex items-center justify-between">
//             <p className="text-sm text-muted-foreground">
//               {unreadCount === 0
//                 ? "Todas as notificações foram lidas"
//                 : `${unreadCount} por ler`}
//             </p>

//             <Button
//               variant="ghost"
//               size="sm"
//               disabled={unreadCount === 0}
//               onClick={() => markAllAsRead(userId)}
//             >
//               <CheckCheck className="mr-2 size-4" />
//               Ler todas
//             </Button>
//           </div>

//           <Separator className="my-4" />

//           <ScrollArea className="h-[calc(100vh-180px)]">
//             <div className="flex flex-col gap-3 pr-3">

//               {notifications.length === 0 && (
//                 <div className="flex flex-col items-center gap-3 py-12 text-center">
//                   <Bell className="size-10 text-muted-foreground" />

//                   <p className="font-medium">
//                     Sem notificações
//                   </p>

//                   <p className="text-sm text-muted-foreground">
//                     Quando houver novidades, aparecerão aqui.
//                   </p>
//                 </div>
//               )}

//               {notifications.map((notification) => (
//                 <div
//                   key={notification.id}
//                   className={`rounded-lg border p-4 transition-colors ${notification.read
//                       ? "bg-background"
//                       : "bg-muted/50 border-primary/20"
//                     }`}
//                 >
//                   <button
//                     type="button"
//                     onClick={() => handleDelete(notification)}
//                     className="absolute right-3 top-3 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
//                     aria-label="Eliminar notificação"
//                   >
//                     <X className="size-4" />
//                   </button>
//                   <div className="flex items-start gap-3">

//                     <div className="mt-1">
//                       {notification.read ? (
//                         <Circle className="size-3 text-muted-foreground" />
//                       ) : (
//                         <Circle className="size-3 fill-primary text-primary" />
//                       )}
//                     </div>

//                     <div className="min-w-0 flex-1 space-y-1">

//                       <p className="font-medium">
//                         {notification.title}
//                       </p>

//                       <p className="text-sm text-muted-foreground">
//                         {notification.message}
//                       </p>

//                       <p className="text-xs text-muted-foreground">
//                         {format(
//                           parseISO(notification.createdAt),
//                           "d 'de' MMMM 'às' HH:mm",
//                           { locale: pt }
//                         )}
//                       </p>

//                       {!notification.read && (
//                         <Button
//                           variant="ghost"
//                           size="sm"
//                           className="mt-2 px-0"
//                           onClick={() =>
//                             markAsRead(notification.id, userId)
//                           }
//                         >
//                           <Check className="mr-2 size-4" />
//                           Marcar como lida
//                         </Button>
//                       )}

//                     </div>
//                   </div>
//                 </div>
//               ))}

//             </div>
//           </ScrollArea>
//         </div>

//       </SheetContent>
//     </Sheet>
//   )
// }

"use client"

import { Bell, Check, CheckCheck, Circle, X, Trash2 } from "lucide-react"
import { format, parseISO } from "date-fns"
import { pt } from "date-fns/locale"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { useTasks } from "@/context/TasksContext"
import { useRouter } from "next/navigation"

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  createdAt: string
  read: boolean
}

interface NotificationSheetProps {
  open: boolean
  userId: string
}

export function NotificationSheet({
  open,
  userId,
}: NotificationSheetProps) {
  const {
    markAsRead,
    markAllAsRead,
    notifications,
    deleteNotification,
    deleteAllNotifications
  } = useTasks()

  const router = useRouter()

  // Apenas notificações do utilizador atual
  const userNotifications = notifications.filter(
    (notification) => notification.userId === userId
  )

  const unreadCount = userNotifications.filter(
    (notification) => !notification.read
  ).length

  // Eliminar uma notificação
  const handleDelete = (id: string) => {
    deleteNotification(id, userId)
    router.refresh()
  }

  // Eliminar todas as notificações
  const handleDeleteAll = () => {
    deleteAllNotifications(userId)
    router.refresh()
  }

  return (
    <Sheet open={open} onOpenChange={() => router.back()}>
      <SheetContent side="right" className="w-full sm:max-w-md">

        <SheetHeader>
          <div className="flex items-center gap-2">
            <SheetTitle>Notificações</SheetTitle>

            {unreadCount > 0 && (
              <Badge variant="destructive">
                {unreadCount}
              </Badge>
            )}
          </div>

          <SheetDescription>
            Consulta as tuas notificações e acompanha as tarefas.
          </SheetDescription>
        </SheetHeader>

        <div className="px-4">

          {/* Ações */}
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">
              {unreadCount === 0
                ? "Todas as notificações foram lidas"
                : `${unreadCount} por ler`}
            </p>

            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                disabled={unreadCount === 0}
                onClick={() => markAllAsRead(userId)}
                className="cursor-pointer"
              >
                <CheckCheck className="mr-2 size-4" />
                Ler todas
              </Button>

              <Button
                variant="ghost"
                size="sm"
                disabled={userNotifications.length === 0}
                onClick={handleDeleteAll}
                className="cursor-pointer text-destructive hover:text-destructive"
              >
                <Trash2 className="mr-2 size-4" />
                Limpar todas
              </Button>
            </div>
          </div>

          <Separator className="my-4" />

          {/* Lista de notificações */}
          <ScrollArea className="h-[calc(100vh-180px)]">
            <div className="flex flex-col gap-3 pr-3">

              {userNotifications.length === 0 && (
                <div className="flex flex-col items-center gap-3 py-12 text-center">
                  <Bell className="size-10 text-muted-foreground" />

                  <p className="font-medium">
                    Sem notificações
                  </p>

                  <p className="text-sm text-muted-foreground">
                    Quando houver novidades, aparecerão aqui.
                  </p>
                </div>
              )}

              {userNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`relative rounded-lg border p-4 pr-10 transition-colors ${notification.read
                      ? "bg-background"
                      : "bg-muted/50 border-primary/20"
                    }`}
                >
                  {/* Eliminar individualmente */}
                  <button
                    type="button"
                    onClick={() => handleDelete(notification.id)}
                    className="cursor-pointer absolute right-3 top-3 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
                    aria-label="Eliminar notificação"
                    title="Eliminar notificação"
                  >
                    <X className="size-4" />
                  </button>

                  <div className="flex items-start gap-3">

                    <div className="mt-1">
                      {notification.read ? (
                        <Circle className="size-3 text-muted-foreground" />
                      ) : (
                        <Circle className="size-3 fill-primary text-primary" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">

                      <p className="font-medium">
                        {notification.title}
                      </p>

                      <p className="text-sm text-muted-foreground">
                        {notification.message}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {format(
                          parseISO(notification.createdAt),
                          "d 'de' MMMM 'às' HH:mm",
                          { locale: pt }
                        )}
                      </p>

                      {!notification.read && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="cursor-pointer mt-2 px-0"
                          onClick={() =>
                            markAsRead(notification.id, userId)
                          }
                        >
                          <Check className="mr-2 size-4" />
                          Marcar como lida
                        </Button>
                      )}

                    </div>
                  </div>
                </div>
              ))}

            </div>
          </ScrollArea>
        </div>

      </SheetContent>
    </Sheet>
  )
}
