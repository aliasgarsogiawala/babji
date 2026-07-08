"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { useLenis } from "@/hooks/useLenis";

// Replaces the old App.js shell: global providers + persistent chrome (Nav/Footer),
// smooth scroll, and toaster. Routing is handled by the Next.js App Router.
export function Providers({ children }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  useLenis();

  return (
    <QueryClientProvider client={queryClient}>
      <Nav />
      <main>{children}</main>
      <Footer />
      <Toaster position="top-center" richColors />
    </QueryClientProvider>
  );
}
