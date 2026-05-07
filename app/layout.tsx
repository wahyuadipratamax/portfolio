import type { Metadata } from "next";
import { fontSans, fontMono } from "./fonts";
import LocaleProvider from "@/lib/locale/LocaleProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wahyu Adi Pratama — Business Systems Engineer",
  description:
    "Business Systems Engineer focused on ERP, LMS, and LIMS platforms. Building scalable workflows, backend systems, and operational tooling.",
  metadataBase: new URL("https://wahyuadipratamax.my.id"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fontSans.variable} ${fontMono.variable}`}>
      <body className="antialiased">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}