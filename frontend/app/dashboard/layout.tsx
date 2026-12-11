import { Suspense } from "react";
import { requireAuth } from "@/utils/auth";
import DashboardHeader from "@/components/Header/DashboardHeader";

export const instant = false;

export default async function Layout({ children }: LayoutProps<"/dashboard">) {
  
    await requireAuth();

    return (
    <>
    <DashboardHeader/>
    <Suspense fallback={<p>Chargement...</p>}>
      {children}
    </Suspense>
    </>
  );
}