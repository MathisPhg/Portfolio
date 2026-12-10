import Header from "@/components/Header/Header";

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <>
    <Header></Header>
    {children}
    </>
  );
}