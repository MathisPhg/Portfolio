import "./globals.css";
import { Suspense } from "react";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body className="bg-white">
        <Suspense fallback={<p>Chargement...</p>}>
          {children}
        </Suspense>
      </body>
    </html>
  );
}
