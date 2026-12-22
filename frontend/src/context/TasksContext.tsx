
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

import type { Task } from "@/types/task";
import { Unit } from "@/types/unit";
import { User } from "@/types/user";
import { Classroom } from "@/types/classroom";
import { Test } from "@/types/test";
import { Work } from "@/types/work";
import type { Notification } from "@/types/notification"

interface TasksContextType {
  tasks: Task[];
  classrooms: Classroom[];
  tests: Test[];
  works: Work[];
  isLoading: boolean;
  c_units: Unit[];
  users: User[];

  // Notifications
  notifications: Notification[];
  unreadCount: (userId: string) => number;
  addNotification: (
    notification: Omit<Notification, "id" | "createdAt" | "read">
  ) => void;
  markAsRead: (id: string, userId: string) => void;
  markAllAsRead: (userId: string) => void;
  deleteNotification: (id: string, userId: string) => void;
  deleteAllNotifications: (userId: string) => void;

  // Tasks
  addTask: (form: Omit<Task, "id" | "status" | "userId" | "isNotification" | "type">, userId: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, updatedTask: Partial<Task>) => void;
  completeTask: (id: string) => void;
  getTaskById: (id: string, userId: string) => Task | undefined;
  getTaskByIdUnit: (idUnit: string, userId: string) => Task[];
  getTaskByIdWork: (idWork: string, userId: string) => Task[];
  getTaskByDate: (date: string, userId: string) => Task[];

  // Classrooms
  addClassroom: (classroom: Omit<Classroom, "id" | "type" | "type">) => void;
  getClassrooms: (userId: string) => Classroom[];
  getClassroomById: (id: string, userId: string) => Classroom | undefined;
  getClassroomByIdUnit: (idUnit: string, userId: string) => Classroom[];
  getClassroomByDate: (date: string, userId: string) => Classroom[];
  updateClassroom: (id: string, userId: string, data: Partial<Omit<Classroom, "id" | "userId">>) => void;
  deleteClassroom: (id: string, userId: string) => void;

  // Tests
  addTest: (test: Omit<Test, "id" | "isNotification" | "type">) => void;
  getTests: (userId: string) => Test[];
  getTestById: (id: string, userId: string) => Test | undefined;
  getTestByIdUnit: (idUnit: string, userId: string) => Test[];
  getTestByDate: (date: string, userId: string) => Test[];
  updateTest: (id: string, userId: string, data: Partial<Omit<Test, "id" | "userId">>) => void;
  deleteTest: (id: string, userId: string) => void;

  // Works
  addWork: (work: Omit<Work, "id" | "isNotification" | "type">) => void;
  getWorks: (userId: string) => Work[];
  getWorkById: (id: string, userId: string) => Work | undefined;
  getWorkByIdUnit: (idUnit: string, userId: string) => Work[];
  getWorkByDate: (date: string, userId: string) => Work[];
  updateWork: (id: string, userId: string, data: Partial<Omit<Work, "id" | "userId">>) => void;
  completeWork: (id: string) => void;
  deleteWork: (id: string, userId: string) => void;

  // Units
  addUnit: (title: string, userId: string) => void;
  deleteUnit: (id: string, userId: string) => void;
  getUnitById: (id: string, userId: string) => Unit | undefined;
  getUnitByName: (title: string, userId: string) => Unit | undefined;
  updateUnitColor: (id: string, color: string) => void;

  // Users
  addUser: (user: Omit<User, "id">) => Promise<void>;
  login: (email: string, password: string) => Promise<User | null>;
  getUserById: (userId: string) => User | undefined;

  // Calendar
  selectedCalendarDate: Date | undefined;
  setSelectedCalendarDate: (date: Date | undefined) => void;
}

const TasksContext = createContext<TasksContextType | null>(null);

const STORAGE_KEY_TASKS = "uniflow-tasks";
const STORAGE_KEY_UNITS = "uniflow_units";
const STORAGE_KEY_USERS = "uniflow_users";
const STORAGE_KEY_CLASSROOMS = "uniflow_classrooms";
const STORAGE_KEY_TESTS = "uniflow_tests";
const STORAGE_KEY_WORKS = "uniflow_works";
const STORAGE_KEY_NOTIFICATIONS = "uniflow_notifications";

export function TasksProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [tests, setTests] = useState<Test[]>([]);
  const [works, setWorks] = useState<Work[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const [c_units, setC_units] = useState<Unit[]>([]);

  const [selectedCalendarDate, setSelectedCalendarDate] =
    useState<Date | undefined>();

  const [isLoading, setIsLoading] = useState(true);

  // Carregar dados do localStorage
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY_TASKS);
      const savedUnits = localStorage.getItem(STORAGE_KEY_UNITS);
      const savedUsers = localStorage.getItem(STORAGE_KEY_USERS);
      const savedClassrooms = localStorage.getItem(STORAGE_KEY_CLASSROOMS);
      const savedTests = localStorage.getItem(STORAGE_KEY_TESTS);
      const savedWorks = localStorage.getItem(STORAGE_KEY_WORKS);
      const savedNotifications = localStorage.getItem(STORAGE_KEY_NOTIFICATIONS);

      if (savedTasks) setTasks(JSON.parse(savedTasks));
      if (savedUnits) setC_units(JSON.parse(savedUnits));
      if (savedUsers) setUsers(JSON.parse(savedUsers));
      if (savedClassrooms) setClassrooms(JSON.parse(savedClassrooms));
      if (savedTests) setTests(JSON.parse(savedTests));
      if (savedWorks) setWorks(JSON.parse(savedWorks));
      if (savedNotifications) setNotifications(JSON.parse(savedNotifications));

      // console.log("TasksContext carregado:", {
      //   tasks: JSON.parse(localStorage.getItem("uniflow-tasks") || "[]").length,
      //   users: JSON.parse(localStorage.getItem("uniflow_users") || "[]").length,
      // })

      // const ids = ['7b23c9bb-3272-4f9f-b5cc-f07f5e386506', 'ec034a44-dc96-48b8-a372-946fd3fb26ae', 'f014b0e8-1ba5-4fb8-9085-88eec8fff5d8', 'b4a11d67-c8f7-4fd5-9b2e-d6e4975c1d6b',
      //   '1841bc97-d6c4-46c4-b993-c64d1569a422', 'ad153670-1682-40ae-8134-bb39c6937375', '8764e258-4f59-4bb0-93de-e6de981bbc48'
      // ]
      // const ids_1 = ['a18742b0-9350-4c39-b3bd-f930d6b30d7d', 'c7752159-ffbf-4e34-b143-763b13d90b08', '8ed2f811-36a3-45ae-8c84-7589696f260f']
      // const ids_2 = ['d7441eab-7b16-4b54-8e73-0268b6cfae1d', 'bb520fcf-2ccb-4cc6-964b-44f96d550cd3', '2f1c474a-3eb3-4ded-9819-96ce241d60a1']
      // const ids_3 = ['76f2edc1-cf85-4e85-9b6b-4abc65859b8a', '396542e1-057c-4c16-9160-1cf6335bb56f', 'ea187026-70e1-4c13-9ee7-594612509036']

      // ids.map((id) => deleteTask(id))
      // ids_1.map((id) => deleteWork(id, 'dbddcecd-71bd-47a0-b847-4d532d4e9f62'))
      // ids_2.map((id) => deleteTest(id, 'dbddcecd-71bd-47a0-b847-4d532d4e9f62'))
      // ids_3.map((id) => deleteClassroom(id, 'dbddcecd-71bd-47a0-b847-4d532d4e9f62'))


    } catch {
      console.error("Erro ao carregar dados do localStorage");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Guardar dados no localStorage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(tasks));
      localStorage.setItem(STORAGE_KEY_UNITS, JSON.stringify(c_units));
      localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
      localStorage.setItem(STORAGE_KEY_CLASSROOMS, JSON.stringify(classrooms));
      localStorage.setItem(STORAGE_KEY_TESTS, JSON.stringify(tests));
      localStorage.setItem(STORAGE_KEY_WORKS, JSON.stringify(works));
      localStorage.setItem(STORAGE_KEY_NOTIFICATIONS, JSON.stringify(notifications));
    }
  }, [
    tasks,
    c_units,
    users,
    classrooms,
    tests,
    works,
    notifications,
    isLoading,
  ]);


  // Contar notificações não lidas de um utilizador
  const unreadCount = (userId: string) =>
    notifications.filter(
      (notification) => notification.userId === userId && !notification.read
    ).length;

  // Criar uma notificação
  const addNotification = useCallback((
    notification: Omit<Notification, "id" | "createdAt" | "read">
  ) => {
    const newNotification: Notification = {
      ...notification,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      read: false,
    }

    setNotifications((previous) => [newNotification, ...previous])
  }, [])

  // Eliminar uma notificação individual
  const deleteNotification = (id: string, userId: string) => {
    const notification = notifications.find(
      (n) => n.id === id && n.userId === userId
    )

    setNotifications((previous) =>
      previous.filter(
        (n) => n.id !== id || n.userId !== userId
      )
    )

    if (!notification) return

    const defaultNotification = {
      bell: false,
      daysBefore: 1,
    }
    if (notification.taskId) {

      const event =
        getTaskById(notification.taskId, userId) ??
        getTestById(notification.taskId, userId) ??
        getClassroomById(notification.taskId, userId) ??
        getWorkById(notification.taskId, userId)

      if (event?.type === 'task') {
        updateTask(notification.taskId, {
          isNotification: defaultNotification,
        })
      }

      if (event?.type === 'test') {
        updateTest(notification.taskId, userId, {
          isNotification: defaultNotification,
        })
      }

      if (event?.type === 'work') {
        updateWork(notification.taskId, userId, {
          isNotification: defaultNotification,
        })
      }
    }
  }

  // Eliminar todas as notificações do utilizador
  const deleteAllNotifications = (userId: string) => {
  const userNotifications = notifications.filter(
    (notification) => notification.userId === userId
  );

  setNotifications((previous) =>
    previous.filter(
      (notification) => notification.userId !== userId
    )
  );

  userNotifications.forEach((notification) => {
    if (!notification.taskId) return;

    const event =
      getTaskById(notification.taskId, userId) ??
      getTestById(notification.taskId, userId) ??
      getWorkById(notification.taskId, userId);

    if (event?.type === "task") {
      updateTask(notification.taskId, {
        isNotification: { bell: false, daysBefore: 1 },
      });
    } else if (event?.type === "test") {
      updateTest(notification.taskId, userId, {
        isNotification: { bell: false, daysBefore: 1 },
      });
    } else if (event?.type === "work") {
      updateWork(notification.taskId, userId, {
        isNotification: { bell: false, daysBefore: 1 },
      });
    }
  });
};

  // Marcar uma notificação individual como lida
  const markAsRead = (id: string, userId: string) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id && notification.userId === userId
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  // Marcar todas as notificações do utilizador como lidas
  const markAllAsRead = (userId: string) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.userId === userId
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  // Eliminar automaticamente notificações com mais de 7 dias
  useEffect(() => {
    const cleanOldNotifications = () => {
      const sevenDays = 7 * 24 * 60 * 60 * 1000
      const now = Date.now()

      setNotifications((previous) => {
        const updated = previous.filter((notification) => {
          const createdAt = new Date(notification.createdAt).getTime()

          // Mantém notificações com datas inválidas
          if (!Number.isFinite(createdAt)) return true

          return now - createdAt <= sevenDays
        })

        return updated.length === previous.length ? previous : updated
      })
    }

    // Limpeza inicial
    cleanOldNotifications()

    // Verificar novamente a cada hora
    const interval = setInterval(cleanOldNotifications, 60 * 60 * 1000)

    return () => clearInterval(interval)
  }, [])

  // useEffect(() => {
  //   if (isLoading) return

  //   const today = new Date()
  //   today.setHours(0, 0, 0, 0)

  //   tasks.forEach((task) => {
  //     if (!task.isNotification.bell) return

  //     const taskDate = new Date(`${task.date}T00:00:00`)

  //     const notificationDate = new Date(taskDate)

  //     notificationDate.setDate(
  //       taskDate.getDate() - task.isNotification.daysBefore
  //     )

  //     notificationDate.setHours(0, 0, 0, 0)

  //     // Diferença em dias entre hoje e a data da tarefa
  //     const diffTime = taskDate.getTime() - today.getTime()
  //     const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  //     // Verificar se chegou a data do lembrete
  //     if (notificationDate.getTime() <= today.getTime()) {
  //       const notification: Omit<
  //         Notification,
  //         "id" | "createdAt" | "read"
  //       > = {
  //         userId: task.userId,
  //         title: `Lembrete de Tarefa: ${task.title}`,
  //         message: `A tarefa "${task.title}" está programada para ${task.date}. ${daysLeft === 0
  //           ? "É hoje!"
  //           : daysLeft === 1
  //             ? "Falta 1 dia para a data da tarefa."
  //             : daysLeft > 1
  //               ? `Faltam ${daysLeft} dias para a data da tarefa.`
  //               : "A data da tarefa já passou."
  //           }`,
  //         taskId: task.id,
  //       }

  //       // Evitar notificações duplicadas
  //       const alreadyExists = notifications.some(
  //         (n) =>
  //           n.userId === task.userId &&
  //           n.taskId === task.id
  //       )

  //       if (!alreadyExists) {
  //         addNotification(notification)
  //       }
  //     }
  //   })

  //   tests.forEach((test) => {
  //     if (!test.isNotification.bell) return

  //     const taskDate = new Date(`${test.date}T00:00:00`)

  //     const notificationDate = new Date(taskDate)

  //     notificationDate.setDate(
  //       taskDate.getDate() - test.isNotification.daysBefore
  //     )

  //     notificationDate.setHours(0, 0, 0, 0)

  //     // Diferença em dias entre hoje e a data da tarefa
  //     const diffTime = taskDate.getTime() - today.getTime()
  //     const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  //     // Verificar se chegou a data do lembrete
  //     if (notificationDate.getTime() <= today.getTime()) {
  //       const notification: Omit<
  //         Notification,
  //         "id" | "createdAt" | "read"
  //       > = {
  //         userId: test.userId,
  //         title: `Lembrete de Tarefa: ${test.title}`,
  //         message: `O teste "${test.title}" está programada para ${test.date}. ${daysLeft === 0
  //           ? "É hoje!"
  //           : daysLeft === 1
  //             ? "Falta 1 dia para a data da tarefa."
  //             : daysLeft > 1
  //               ? `Faltam ${daysLeft} dias para a data da tarefa.`
  //               : "A data da tarefa já passou."
  //           }`,
  //         taskId: test.id,
  //       }

  //       // Evitar notificações duplicadas
  //       const alreadyExists = notifications.some(
  //         (n) =>
  //           n.userId === test.userId &&
  //           n.taskId === test.id
  //       )

  //       if (!alreadyExists) {
  //         addNotification(notification)
  //       }
  //     }
  //   })

  //   works.forEach((task) => {
  //     if (!task.isNotification.bell) return

  //     const taskDate = new Date(`${task.date}T00:00:00`)

  //     const notificationDate = new Date(taskDate)

  //     notificationDate.setDate(
  //       taskDate.getDate() - task.isNotification.daysBefore
  //     )

  //     notificationDate.setHours(0, 0, 0, 0)

  //     // Diferença em dias entre hoje e a data da tarefa
  //     const diffTime = taskDate.getTime() - today.getTime()
  //     const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  //     // Verificar se chegou a data do lembrete
  //     if (notificationDate.getTime() <= today.getTime()) {
  //       const notification: Omit<
  //         Notification,
  //         "id" | "createdAt" | "read"
  //       > = {
  //         userId: task.userId,
  //         title: `Lembrete de Tarefa: ${task.title}`,
  //         message: `O trabalho "${task.title}" está programada para ${task.date}. ${daysLeft === 0
  //           ? "É hoje!"
  //           : daysLeft === 1
  //             ? "Falta 1 dia para a data da tarefa."
  //             : daysLeft > 1
  //               ? `Faltam ${daysLeft} dias para a data da tarefa.`
  //               : "A data da tarefa já passou."
  //           }`,
  //         taskId: task.id,
  //       }

  //       // Evitar notificações duplicadas
  //       const alreadyExists = notifications.some(
  //         (n) =>
  //           n.userId === task.userId &&
  //           n.taskId === task.id
  //       )

  //       if (!alreadyExists) {
  //         addNotification(notification)
  //       }
  //     }
  //   })
  // }, [tasks, tests, works, notifications, isLoading, addNotification])

  useEffect(() => {
  if (isLoading) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const events = [
    ...tasks,
    ...tests,
    ...works,
  ];

  events.forEach((event) => {
    if (!event.isNotification?.bell) return;

    if (!event.date) return;

    const eventDate = new Date(`${event.date}T00:00:00`);

    if (Number.isNaN(eventDate.getTime())) return;

    const notificationDate = new Date(eventDate);

    notificationDate.setDate(
      notificationDate.getDate() -
      (event.isNotification.daysBefore ?? 1)
    );

    notificationDate.setHours(0, 0, 0, 0);

    const diffTime = eventDate.getTime() - today.getTime();

    const daysLeft = Math.ceil(
      diffTime / (1000 * 60 * 60 * 24)
    );

    if (notificationDate.getTime() > today.getTime()) return;

    const alreadyExists = notifications.some(
      (notification) =>
        notification.userId === event.userId &&
        notification.taskId === event.id
    );

    if (alreadyExists) return;

    const eventName =
      event.type === "task"
        ? "A tarefa"
        : event.type === "test"
          ? "O teste"
          : "O trabalho";

    const notification: Omit<
      Notification,
      "id" | "createdAt" | "read"
    > = {
      userId: event.userId,
      title: `Lembrete de ${event.type === "task" ? "Tarefa" : event.type === "test" ? "Teste" : "Trabalho"}: ${event.title}`,
      message: `${eventName} "${event.title}" está programada para ${event.date}. ${
        daysLeft === 0
          ? "É hoje!"
          : daysLeft === 1
            ? "Falta 1 dia."
            : daysLeft > 1
              ? `Faltam ${daysLeft} dias.`
              : "A data já passou."
      }`,
      taskId: event.id,
    };

    addNotification(notification);
  });

}, [tasks, tests, works, notifications, isLoading, addNotification]);

  // useEffect(() => {
  //   if (isLoading) return

  //   tasks.forEach((task) => {
  //     if (task.isNotification.bell) {
  //       const taskDate = new Date(task.date)
  //       const notificationDate = new Date(taskDate)

  //       notificationDate.setDate(
  //         taskDate.getDate() - task.isNotification.daysBefore
  //       )

  //       const today = new Date()

  //       notificationDate.setHours(0, 0, 0, 0)
  //       today.setHours(0, 0, 0, 0)

  //       if (notificationDate.getTime() < today.getTime()) {
  //         const notification: Omit<
  //           Notification,
  //           "id" | "createdAt" | "read"
  //         > = {
  //           userId: task.userId,
  //           title: `Lembrete de Tarefa: ${task.title}`,
  //           message: `A tarefa "${task.title}" está programada para ${task.date}. Falta ${today.getDay() - notificationDate.getDay()} dias para a data da tarefa.`,
  //           taskId: task.id,
  //         }

  //         // Evitar notificações duplicadas
  //         const alreadyExists = notifications.some(
  //           (n) =>
  //             n.userId === task.userId &&
  //             n.title === notification.title &&
  //             n.message === notification.message
  //         )

  //         if (!alreadyExists) {
  //           addNotification(notification)
  //         }
  //       }
  //     }
  //   })
  // }, [tasks, notifications, isLoading, addNotification])

  // Hash da password
  async function hashPassword(password: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);

    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    return Array.from(new Uint8Array(hashBuffer))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  // =========================
  // USERS CRUD
  // =========================

  const addUser = async (user: Omit<User, "id">) => {
    const newUser: User = {
      id: crypto.randomUUID(),
      name: user.name,
      email: user.email,
      password: await hashPassword(user.password),
    };

    setUsers((prev) => [...prev, newUser]);
  };

  const getUserById = (userId: string) => {
    return users.find((user) => user.id === userId);
  };

  const login = async (email: string, password: string) => {
    const user = users.find((u) => u.email === email);

    if (!user) return null;

    const passwordHash = await hashPassword(password);

    if (user.password !== passwordHash) return null;

    localStorage.setItem("uniflow-auth", user.id);

    return user;
  };

  // =========================
  // UNITS CRUD
  // =========================

  const addUnit = (title: string, userId: string) => {
    const newUnit: Unit = {
      id: crypto.randomUUID(),
      userId,
      title,
      url: `/${userId}/units`,
      color: "#fce093",
    };

    newUnit.url = `/${userId}/units/${newUnit.id}`;

    setC_units((prev) => [...prev, newUnit]);
  };

  const getUnitById = (id: string, userId: string): Unit | undefined => {
    return c_units.find(
      (unit) => unit.id === id && unit.userId === userId
    );
  };

  const getUnitByName = (title: string, userId: string): Unit | undefined => {
    return c_units.find(
      (unit) => unit.title === title && unit.userId === userId
    );
  };

  const deleteUnit = (id: string, userId: string) => {

    const tasksByUnit = getTaskByIdUnit(id, userId)
    const testByUnit = getTestByIdUnit(id, userId)
    const workByUnit = getWorkByIdUnit(id, userId)
    const classroomByUnit = getClassroomByIdUnit(id, userId)
    for (const v of tasksByUnit) {
      deleteTask(v.id)
    }
    for (const v of testByUnit) {
      deleteTest(v.id, userId)
    }
    for (const v of workByUnit) {
      deleteWork(v.id, userId)
    }
    for (const v of classroomByUnit) {
      deleteClassroom(v.id, userId)
    }
    setC_units((prev) => prev.filter((unit) => unit.id !== id));
  };

  const updateUnitColor = (id: string, color: string) => {
    setC_units((prev) =>
      prev.map((unit) =>
        unit.id === id ? { ...unit, color } : unit
      )
    );
  };

  // =========================
  // TASKS CRUD
  // =========================

  const addTask = (
    form: Omit<Task, "id" | "status" | "userId" | "isNotification" | "type">,
    userId: string
  ) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      ...form,
      status: "Pendente",
      userId,
      type: "task",
      isNotification: { bell: false, daysBefore: 1 }
    };

    setTasks((prev) => [...prev, newTask]);
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const updateTask = (id: string, updatedTask: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, ...updatedTask } : task
      )
    );
  };

  const getTaskById = (id: string, userId: string): Task | undefined => {
    return tasks.find(
      (task) => task.id === id && task.userId === userId
    );
  };

  const getTaskByIdUnit = (idUnit: string, userId: string): Task[] => {
    return tasks.filter(
      (task) => task.subject === idUnit && task.userId === userId
    );
  };

  const getTaskByIdWork = (idWork: string, userId: string): Task[] => {
    return tasks.filter(
      (task) => task.workId === idWork && task.userId === userId
    );
  };

  const getTaskByDate = (date: string, userId: string): Task[] => {
    return tasks.filter(
      (task) => task.date === date && task.userId === userId
    );
  };

  // const completeTask = (id: string) => {
  //   setTasks((prev) =>
  //     prev.map((task) =>
  //       task.id === id
  //         ? {
  //           ...task,
  //           status:
  //             task.status === "Concluída" ? "Pendente" : "Concluída",
  //         }
  //         : task
  //     )
  //   );
  // };

  const completeTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
            ...task,
            status:
              task.status === "Pendente" ? "Em progresso" : "Concluída",
          }
          : task
      )
    );
  }

  // =========================
  // CLASSROOMS CRUD
  // =========================

  const addClassroom = (classroom: Omit<Classroom, "id" | "type">) => {
    const newClassroom: Classroom = {
      ...classroom,
      type: "classroom",
      id: crypto.randomUUID(),
    };

    setClassrooms((prev) => [...prev, newClassroom]);
  };

  const getClassrooms = (userId: string): Classroom[] => {
    return classrooms.filter(
      (classroom) => classroom.userId === userId
    );
  };

  const getClassroomById = (
    id: string,
    userId: string
  ): Classroom | undefined => {
    return classrooms.find(
      (classroom) =>
        classroom.id === id && classroom.userId === userId
    );
  };

  const getClassroomByIdUnit = (idUnit: string, userId: string): Classroom[] => {
    return classrooms.filter(
      (classroom) => classroom.subject === idUnit && classroom.userId === userId
    );
  };

  const getClassroomByDate = (date: string, userId: string): Classroom[] => {
    return classrooms.filter(
      (classroom) => classroom.date === date && classroom.userId === userId
    );
  };

  const updateClassroom = (
    id: string,
    userId: string,
    data: Partial<Omit<Classroom, "id" | "userId">>
  ) => {
    setClassrooms((prev) =>
      prev.map((classroom) =>
        classroom.id === id && classroom.userId === userId
          ? { ...classroom, ...data }
          : classroom
      )
    );
  };

  const deleteClassroom = (id: string, userId: string) => {
    setClassrooms((prev) =>
      prev.filter(
        (classroom) =>
          !(classroom.id === id && classroom.userId === userId)
      )
    );
  };

  // =========================
  // TESTS CRUD
  // =========================

  const addTest = (test: Omit<Test, "id" | "isNotification" | "type">) => {
    const newTest: Test = {
      ...test,
      id: crypto.randomUUID(),
      type: "test",
      isNotification: { bell: false, daysBefore: 1 }
    };

    setTests((prev) => [...prev, newTest]);
  };

  const getTests = (userId: string): Test[] => {
    return tests.filter((test) => test.userId === userId);
  };

  const getTestById = (
    id: string,
    userId: string
  ): Test | undefined => {
    return tests.find(
      (test) => test.id === id && test.userId === userId
    );
  };

  const getTestByIdUnit = (idUnit: string, userId: string): Test[] => {
    return tests.filter(
      (test) => test.subject === idUnit && test.userId === userId
    );
  };

  const getTestByDate = (date: string, userId: string): Test[] => {
    return tests.filter(
      (test) => test.date === date && test.userId === userId
    );
  };

  const updateTest = (
    id: string,
    userId: string,
    data: Partial<Omit<Test, "id" | "userId">>
  ) => {
    setTests((prev) =>
      prev.map((test) =>
        test.id === id && test.userId === userId
          ? { ...test, ...data }
          : test
      )
    );
  };

  const deleteTest = (id: string, userId: string) => {
    setTests((prev) =>
      prev.filter(
        (test) => !(test.id === id && test.userId === userId)
      )
    );
  };

  // =========================
  // WORKS CRUD
  // =========================

  const addWork = (work: Omit<Work, "id" | "isNotification" | "type">) => {
    const newWork: Work = {
      ...work,
      id: crypto.randomUUID(),
      type: "work",
      isNotification: { bell: false, daysBefore: 1 }
    };

    setWorks((prev) => [...prev, newWork]);
  };

  const getWorks = (userId: string): Work[] => {
    return works.filter((work) => work.userId === userId);
  };

  const getWorkById = (
    id: string,
    userId: string
  ): Work | undefined => {
    return works.find(
      (work) => work.id === id && work.userId === userId
    );
  };

  const getWorkByIdUnit = (idUnit: string, userId: string): Work[] => {
    return works.filter(
      (work) => work.subject === idUnit && work.userId === userId
    );
  };

  const getWorkByDate = (date: string, userId: string): Work[] => {
    return works.filter(
      (work) => work.date === date && work.userId === userId
    );
  };

  const completeWork = (id: string) => {
    setWorks((prev) =>
      prev.map((work) =>
        work.id === id
          ? {
            ...work,
            status:
              work.status === "Pendente" ? "Em progresso" : "Concluída",
          }
          : work
      )
    );
  }

  const updateWork = (
    id: string,
    userId: string,
    data: Partial<Omit<Work, "id" | "userId">>
  ) => {
    setWorks((prev) =>
      prev.map((work) =>
        work.id === id && work.userId === userId
          ? { ...work, ...data }
          : work
      )
    );
  };

  const deleteWork = (id: string, userId: string) => {
    setWorks((prev) =>
      prev.filter(
        (work) => !(work.id === id && work.userId === userId)
      )
    );
    const tasks_id_work = getTaskByIdWork(id, userId)
    tasks_id_work.map((task) => deleteTask(task.id))
  };

  // =========================
  // PROVIDER
  // =========================

  return (
    <TasksContext.Provider
      value={{
        tasks,
        classrooms,
        tests,
        works,
        c_units,
        users,
        notifications,
        selectedCalendarDate,
        isLoading,

        // Notifications
        unreadCount,
        addNotification,
        deleteNotification,
        deleteAllNotifications,
        markAsRead,
        markAllAsRead,

        // Tasks
        addTask,
        deleteTask,
        updateTask,
        getTaskById,
        getTaskByIdUnit,
        getTaskByIdWork,
        getTaskByDate,
        completeTask,

        // Classrooms
        addClassroom,
        getClassrooms,
        getClassroomById,
        getClassroomByIdUnit,
        getClassroomByDate,
        updateClassroom,
        deleteClassroom,

        // Tests
        addTest,
        getTests,
        getTestById,
        getTestByIdUnit,
        getTestByDate,
        updateTest,
        deleteTest,

        // Works
        addWork,
        getWorks,
        getWorkById,
        getWorkByIdUnit,
        getWorkByDate,
        updateWork,
        completeWork,
        deleteWork,

        // Units
        addUnit,
        getUnitById,
        getUnitByName,
        deleteUnit,
        updateUnitColor,

        // Users
        addUser,
        login,
        getUserById,

        // Calendar
        setSelectedCalendarDate,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error("useTasks deve ser utilizado dentro de TasksProvider");
  }

  return context;
}
