// import type { Metadata } from "next";
// import "../globals.css";
// import { Toaster } from "@/components/ui/toast";
// import { AppSidebar } from "@/components/app-sidebar"
// import {
//   SidebarInset,
//   SidebarProvider,
// } from "@/components/ui/sidebar"

// export const metadata: Metadata = {
//   title: "UniFlow",
//   description: "Organiza tarefas, aulas, testes e trabalhos num só espaço.",
// };

// export default function RootLayout({ children, modal }: {
//   children: React.ReactNode;
//   modal: React.ReactNode;
// }) {
//   return (
//           <SidebarProvider>
//             <AppSidebar />
//             <SidebarInset>
//               {children}
//                {modal}
//               <Toaster />
//             </SidebarInset>
//           </SidebarProvider>
//   );
// }


import type { Metadata } from "next";
import "../globals.css";
import { Toaster } from "@/components/ui/toast";
import { AppSidebar } from "@/components/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";

export const metadata: Metadata = {
  title: "UniFlow",
  description: "Organiza tarefas, aulas, testes e trabalhos num só espaço.",
};

export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset>
        {children}
      </SidebarInset>

      {modal}

      <Toaster />
    </SidebarProvider>
  );
}