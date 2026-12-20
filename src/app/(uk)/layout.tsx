import type { Metadata } from "next";
import RootLayout from "@/components/RootLayout/RootLayout";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata("uk");

export default function UkrainianLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootLayout locale="uk">{children}</RootLayout>;
}
