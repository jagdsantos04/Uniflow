// // import type { Metadata } from "next";
// // import "../globals.css";
// // import { Toaster } from "@/components/ui/toast";
// // import { AppSidebar } from "@/components/app-sidebar"
// // import {
// //   SidebarInset,
// //   SidebarProvider,
// // } from "@/components/ui/sidebar"

// // export const metadata: Metadata = {
// //   title: "UniFlow",
// //   description: "Organiza tarefas, aulas, testes e trabalhos num só espaço.",
// // };

// // export default function RootLayout({ children, modal }: {
// //   children: React.ReactNode;
// //   modal: React.ReactNode;
// // }) {
// //   return (
// //           <SidebarProvider>
// //             <AppSidebar />
// //             <SidebarInset>
// //               {children}
// //                {modal}
// //               <Toaster />
// //             </SidebarInset>
// //           </SidebarProvider>
// //   );
// // }


// import type { Metadata } from "next";
// import "../globals.css";
// import { Toaster } from "@/components/ui/toast";
// import { AppSidebar } from "@/components/app-sidebar";
// import {
//   SidebarInset,
//   SidebarProvider,
// } from "@/components/ui/sidebar";

// export const metadata: Metadata = {
//   title: "UniFlow",
//   description: "Organiza tarefas, aulas, testes e trabalhos num só espaço.",
// };

// export default function RootLayout({
//   children,
//   modal,
// }: {
//   children: React.ReactNode;
//   modal: React.ReactNode;
// }) {
//   return (
//     <SidebarProvider>
//       <AppSidebar />

//       <SidebarInset>
//         {children}
//       </SidebarInset>

//       {modal}

//       <Toaster />
//     </SidebarProvider>
//   );
// }

import type { Metadata } from "next";
import "../globals.css";
import { Toaster } from "@/components/ui/toast";
import { AppSidebar } from "@/components/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Menu } from "lucide-react";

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
        {/* Menu apenas para dispositivos móveis */}
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4 md:hidden">
          <SidebarTrigger>
            <Menu className="size-5" />
          </SidebarTrigger>

          <span className="font-semibold">UniFlow</span>
        </header>

        {children}
      </SidebarInset>

      {modal}

      <Toaster />
    </SidebarProvider>
  );
}