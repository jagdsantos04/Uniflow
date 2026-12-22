import { ListTodo } from "lucide-react";

export default function NotFoundTask({type}:{type :string}) {

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
      <ListTodo className="mx-auto h-10 w-10 text-slate-300" />
      <h3 className="mt-3 font-semibold text-slate-700">
        Não foram encontrad{type}
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        Experimenta alterar a pesquisa ou os filtros.
      </p>
    </div>
  )
}