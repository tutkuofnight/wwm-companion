import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient, TRPCProvider, trpcClient } from './lib/trpc';
import "./index.css";
import { ThemeProvider } from '@/components/theme-provider'

import { RouterProvider } from "react-router/dom"
import routes from "@/routes";

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TRPCProvider queryClient={queryClient} trpcClient={trpcClient}>
        <ThemeProvider defaultTheme="system">
          <RouterProvider router={routes} />
        </ThemeProvider>
      </TRPCProvider>
    </QueryClientProvider>
  );
}

export default App;
