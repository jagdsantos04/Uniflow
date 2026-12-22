
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { User } from "@/types/user";

export default function Page() {
  const router = useRouter();

  useEffect(() => {
    const userId = localStorage.getItem("uniflow-auth");

    if (userId) {
      router.replace(`/${userId}/dashboard`);
    } else {
      router.replace("/login");
    }
  }, [router]);

  return null;
}

// meter a imagem no conteiner do docker 
// cd frontend
// npm install
