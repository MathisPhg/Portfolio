import { requireAuth } from "@/utils/auth";

export default async function Layout({ children }: LayoutProps<"/dashboard">) {
  
    await requireAuth();

    return (
    <>
    {children}
    </>
  );
}