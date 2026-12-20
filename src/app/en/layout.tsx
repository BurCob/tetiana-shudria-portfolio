import type { Metadata } from "next";
import RootLayout from "@/components/RootLayout/RootLayout";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata("en");

export default function EnglishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootLayout locale="en">{children}</RootLayout>;
}
