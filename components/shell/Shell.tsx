"use client";

import { motion } from "framer-motion";
import { Header } from "./Header";
import { TabBelt } from "./TabBelt";
import { PageBackground } from "./PageBackground";
import { KeyboardHints } from "./KeyboardHints";
import { PageTransition } from "@/components/motion/PageTransition";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { headerSlide, tabBeltSlide } from "@/lib/animations";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import type { PublicUser } from "@/components/auth/types";

interface ShellProps {
  user: PublicUser | null;
  children: React.ReactNode;
}

export function Shell({ user, children }: ShellProps) {
  return (
    <AuthProvider user={user}>
      <div className="relative flex min-h-screen flex-col">
        <PageBackground />

        <motion.div variants={headerSlide} initial="initial" animate="animate">
          <Header user={user} />
        </motion.div>

        <motion.div variants={tabBeltSlide} initial="initial" animate="animate">
          <TabBelt />
        </motion.div>

        <main className="relative flex flex-1 flex-col">
          <div className="mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-10 xl:px-14">
            <ErrorBoundary>
              <PageTransition>{children}</PageTransition>
            </ErrorBoundary>
          </div>
        </main>

        <KeyboardHints />
      </div>
    </AuthProvider>
  );
}
