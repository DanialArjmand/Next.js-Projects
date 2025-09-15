"use client";

import { AuthProvider } from "../app/context/AuthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./custom-toast.css";

import "./globals.css";

const queryClient = new QueryClient();

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body suppressHydrationWarning={true}>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            {children}
            <ToastContainer rtl={true} position="top-right" autoClose={4000} />
          </AuthProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
