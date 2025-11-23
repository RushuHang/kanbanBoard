import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { Toast } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: "Kanban Board",
  description: "Kanban demo with Next.js, Redux, dnd-kit, and Framer Motion",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <Providers>
          {children}
          <Toast />
        </Providers>
      </body>
    </html>
  );
}
