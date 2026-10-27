import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function ComponentPreviewPage() {
  if (process.env.NODE_ENV === "development") {
    const { ComponentShowcase } = await import("./_components/component-showcase");
    return <ComponentShowcase />;
  }

  notFound();
}
