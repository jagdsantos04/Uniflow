
"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  CalendarDays,
  Clock3,
  CheckCircle2,
  Circle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from "next/navigation";
import { Task as taskType } from "@/types/task";
import { Classroom as classroomType } from "@/types/classroom";
import { Test as testType } from "@/types/test";
import { Work as workType } from "@/types/work";
import { useTasks } from "@/context/TasksContext";
import Task from "@/components/Task"
import NotFoundTask from "@/components/NotFoundTask";
import { Progress } from "./ui/progress";
import { format, isValid, parse } from "date-fns";
import { pt } from "date-fns/locale"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import Classroom from "./Classroom";
import Test from "./Test";
import Work from "./Work";
import { Loading } from "./Loading";

const task = {
  title: "Desenvolver protótipo da aplicação",
  description:
    "Criar o protótipo de alta fidelidade da interface, incluindo a página principal e a gestão de tarefas.",
  subject: "Interfaces Pessoa-Máquina",
  deadline: "25 de novembro de 2026",
  priority: "Alta" as const,
  status: "Em progresso" as const,
  completedSubtasks: 3,
  totalSubtasks: 5,
};


export default function PageTaskByDate({ date, userId }: { date: string, userId: string }) {

  const { tasks, isLoading, getUnitById, getTaskByDate, getTestByDate, getClassroomByDate, getWorkByDate } = useTasks()
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("");
  const [filter, setFilter] = useState("Todas");

  const router = useRouter();

  const dateS = parse(date, "dd-MM-yyyy", new Date())

  if (!isValid(dateS)) {
    return null
  }

  const originalDate = format(dateS, "yyyy-MM-dd", {
    locale: pt,
  })

  console.log(originalDate)

  const tasksByDate = getTaskByDate(originalDate, userId)
  const testsByDate = getTestByDate(originalDate, userId)
  const worksByDate = getWorkByDate(originalDate, userId)
  const classroomByDate = getClassroomByDate(originalDate, userId)


  // const query = new URLSearchParams({
  //   search: search,
  //   filter: filter,
  //   subject: subject
  // });
  console.log(tasksByDate)

  const searchParams = useSearchParams();

  function updateQuery(
    key: string,
    value: string
  ) {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    router.replace(`?${params.toString()}`);
  }

  const worksWithUpdatedStatus = useMemo(() => {
    return worksByDate.map((work) => {
      const workTasks = tasks.filter(
        (task) => task.workId === work.id && task.userId === userId
      );

      const updatedStatus: workType["status"] =
        workTasks.length === 0
          ? "Pendente"
          : workTasks.every((task) => task.status === "Concluída")
            ? "Concluída"
            : "Em progresso";

      return {
        ...work,
        status: updatedStatus,
      };
    });
  }, [worksByDate, tasks, userId]);

  const filteredTasks = useMemo(() => {
    return tasksByDate.filter((task: taskType) => {
      const searchP = searchParams.get("search") || "";
      const filterS = searchParams.get("filter_status") || "Todas";
      const filterP = searchParams.get("filter_priority") || "Todas";
      const subjectP = searchParams.get("subject") || "";

      const uc = getUnitById(task.subject, userId)

      const matchesSearch =
        task.title.toLowerCase().includes(searchP.toLowerCase()) ||
        uc?.title.toLowerCase().includes(searchP.toLowerCase());

      const matchesFilterS =
        filterS === "Todas" || task.status === filterS;

      const matchesFilterP =
        filterP === "Todas" || task.priority === filterP;

      const matchesSubject =
        !subjectP || uc?.title === subjectP;


      return matchesSearch && matchesFilterP && matchesFilterS && matchesSubject
    });
  }, [tasksByDate, searchParams, userId, getUnitById]);


  console.log(task)

  function toggleStatusFilter(status: string) {
    const current = searchParams.get("filter_status");

    updateQuery(
      "filter_status",
      current === status ? "" : status
    );
  }


  const filteredWorks = useMemo(() => {
    return worksWithUpdatedStatus.filter((work: workType) => {
      const searchP = searchParams.get("search") || "";
      const filterS = searchParams.get("filter_status") || "Todas";
      const filterP = searchParams.get("filter_priority") || "Todas";
      const subjectP = searchParams.get("subject") || "";

      const uc = getUnitById(work.subject, userId);

      const matchesSearch =
        work.title.toLowerCase().includes(searchP.toLowerCase()) ||
        uc?.title.toLowerCase().includes(searchP.toLowerCase());

      const matchesFilterS =
        filterS === "Todas" || work.status === filterS;

      const matchesFilterP =
        filterP === "Todas" || work.priority === filterP;

      const matchesSubject =
        !subjectP || uc?.title === subjectP;


      return matchesSearch && matchesFilterP && matchesFilterS && matchesSubject;
    });
  }, [worksWithUpdatedStatus, searchParams, userId, getUnitById]);

  const filteredTests = useMemo(() => {
    return testsByDate.filter((test: testType) => {
      const searchP = searchParams.get("search") || "";
      const subjectP = searchParams.get("subject") || "";

      const uc = getUnitById(test.subject, userId);

      const matchesSearch =
        test.title.toLowerCase().includes(searchP.toLowerCase()) ||
        uc?.title.toLowerCase().includes(searchP.toLowerCase());

      const matchesSubject =
        !subjectP || uc?.title === subjectP;

      return matchesSearch && matchesSubject;
    });
  }, [testsByDate, searchParams, userId, getUnitById]);

  const filteredClassrooms = useMemo(() => {
    return classroomByDate.filter((classroom: classroomType) => {
      const searchP = searchParams.get("search") || "";
      const subjectP = searchParams.get("subject") || "";

      const uc = getUnitById(classroom.subject, userId);

      const matchesSearch =
        classroom.title.toLowerCase().includes(searchP.toLowerCase()) ||
        uc?.title.toLowerCase().includes(searchP.toLowerCase());

      const matchesSubject =
        !subjectP || uc?.title === subjectP;

      return matchesSearch && matchesSubject;
    });
  }, [classroomByDate, searchParams, userId, getUnitById]);


 const stats = useMemo(() => {
    const total = tasksByDate.length + worksByDate.length;

    const completed_works = worksWithUpdatedStatus.filter(
      (work: workType) => work.status === "Concluída"
    ).length;

    const completed_tasks = tasksByDate.filter(
      (task: taskType) => task.status === "Concluída"
    ).length;

    const completed = completed_works + completed_tasks

    const pending_tasks = tasksByDate.filter(
      (task: taskType) => task.status === "Pendente"
    ).length;

    const pending_works = worksWithUpdatedStatus.filter(
      (work: workType) => work.status === "Pendente"
    ).length;

    const pending = pending_works + pending_tasks

    const inProgress_tasks = tasksByDate.filter(
      (task: taskType) => task.status === "Em progresso"
    ).length;

    const inProgress_works = worksWithUpdatedStatus.filter(
      (work: workType) => work.status === "Em progresso"
    ).length;

    const inProgress = inProgress_works + inProgress_tasks

    const percentage = total > 0
      ? (completed / total) * 100
      : 0;

    return {
      total,
      completed,
      pending,
      inProgress,
      percentage,
    };
  }, [tasks, worksWithUpdatedStatus]);

  return (
    <>
      <main className="min-h-screen bg-[#F7F9F8] p-4 sm:p-6 lg:p-10">
        <div className="mx-auto max-w-6xl space-y-8">

          {/* Header */}
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-teal-700">
                Espaço académico
              </p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-800">
                Os meus eventos do dia {date}
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Organiza o teu trabalho e mantém tudo sob controlo.
              </p>
            </div>

            <Button
              onClick={() => router.push(`/${userId}/newtask`)}
              className="h-11 rounded-xl bg-teal-700 text-white px-5 font-semibold  shadow-sm shadow-primary/15 hover:bg-primary/90 hover:shadow-md cursor-pointer"
            >
              <Plus className="mr-2 h-4 w-4" />
              Nova tarefa
            </Button>
          </header>

          {/* Statistics */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard
              title="Por fazer"
              value={stats.pending}
              icon={<Circle className="h-5 w-5" />}
              color="text-amber-600"
              onClick={() => toggleStatusFilter("Pendente")}
            />

            <StatCard
              title="Em progresso"
              value={stats.inProgress}
              icon={<Clock3 className="h-5 w-5" />}
              color="text-teal-700"
              onClick={() => toggleStatusFilter("Em progresso")}
            />

            <StatCard
              title="Concluídas"
              value={stats.completed}
              icon={<CheckCircle2 className="h-5 w-5" />}
              color="text-emerald-600"
              onClick={() => toggleStatusFilter("Concluída")}
            />
          </section>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progresso das tarefas</span>
              <span className="text-muted-foreground">{`${stats.percentage}%`}</span>
            </div>

            <Progress value={stats.percentage} className="h-2" />
          </div>

          {/* Task section */}
          <section className="space-y-5">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-800">
                  Lista de tarefas
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Tens {filteredTasks.length + filteredWorks.length + filteredTests.length + filteredClassrooms.length} tarefas registadas.
                </p>
              </div>
            </div>

            {/* Search and filters */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  placeholder="Pesquisar tarefas ou disciplinas..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    updateQuery("search", e.target.value);
                  }}
                  className="h-11 rounded-xl border-slate-200 bg-white pl-10"
                />
              </div>

              <select
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  updateQuery("filter_priority", e.target.value);
                }}
                className="cursor-pointer h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value="Todas" className="cursor-pointer">Todas urgencias</option>
                <option value="Muito urgente" className="cursor-pointer">Muito urgente</option>
                <option value="Urgente" className="cursor-pointer">Urgente</option>
                <option value="Pouco urgente" className="cursor-pointer">Pouco urgente</option>
              </select>
            </div>

            {/* Tasks */}
            <div className="space-y-3">
              {isLoading ? (
                <Loading/>
              ) : (
                <>
                  <Accordion itemType="multiple" className="space-y-2">

                    {/* Tarefas */}
                    <AccordionItem value="tasks">
                      <AccordionTrigger className="cursor-pointer">
                        Tarefas ({filteredTasks.length})
                      </AccordionTrigger>
                      <AccordionContent>
                        {filteredTasks.length === 0 ? (
                         <NotFoundTask type="as Tarefas"/>
                        ) : (
                          <div className="space-y-3">
                            {filteredTasks.map((task) => (
                              <Task key={task.id} task={task} userId={userId} />
                            ))}
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>

                    {/* Trabalhos */}
                    <AccordionItem value="works">
                      <AccordionTrigger className="cursor-pointer">
                        Trabalhos ({filteredWorks.length})
                      </AccordionTrigger>
                      <AccordionContent>
                        {filteredWorks.length === 0 ? (
                          <NotFoundTask type="os Trabalhos"/>
                        ) : (
                          <div className="space-y-3">
                            {filteredWorks.map((work) => (
                              <Work key={work.id} work={work} userId={userId} />
                            ))}
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>

                    {/* Testes */}
                    <AccordionItem value="tests">
                      <AccordionTrigger className="cursor-pointer">
                        Testes ({filteredTests.length})
                      </AccordionTrigger>
                      <AccordionContent>
                        {filteredTests.length === 0 ? (
                          <NotFoundTask type="os Testes"/>
                        ) : (
                          <div className="space-y-3">
                            {filteredTests.map((test) => (
                              <Test key={test.id} test={test} userId={userId} />
                            ))}
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>

                    {/* Aulas */}
                    <AccordionItem value="classrooms">
                      <AccordionTrigger className="cursor-pointer">
                        Aulas ({filteredClassrooms.length})
                      </AccordionTrigger>
                      <AccordionContent>
                        {filteredClassrooms.length === 0 ? (
                          <NotFoundTask type="as Aulas"/>
                        ) : (
                          <div className="space-y-3">
                            {filteredClassrooms.map((classroom) => (
                              <Classroom
                                key={classroom.id}
                                classroom={classroom}
                                userId={userId}
                              />
                            ))}
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>

                  </Accordion>
                </>
              )}
            </div>
          </section>
        </div>
      </main>
      <footer className="bg-[#F7F9F8] text-center text-xs text-gray-400 py-2">
        Informação: Os testes e as aulas não têm estado, pelo que não são
        filtrados pelo filtro de estados.
      </footer>
    </>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
  onClick,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  onClick?: () => void;
}) {
  return (
    <Card
      onClick={onClick}
      className={`rounded-2xl border-slate-200/80 bg-white shadow-sm ${onClick ? "cursor-pointer transition-all hover:shadow-md hover:-translate-y-1" : ""
        }`}
    >
      <CardContent className="flex items-center justify-between p-5">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-800">
            {value}
          </p>
        </div>

        <div className={`rounded-xl bg-slate-50 p-3 ${color}`}>
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}


