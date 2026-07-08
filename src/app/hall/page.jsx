"use client";
import { Suspense } from "react";
import Hall from "@/components/pages/Hall";
export default function Page() {
  return (
    <Suspense fallback={null}>
      <Hall />
    </Suspense>
  );
}
