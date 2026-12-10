"use client";

import dynamic from "next/dynamic";
import { WorldHUD } from "@/components/ui/WorldHUD";

const WorldCanvas = dynamic(
  () => import("@/components/world/WorldCanvas").then((m) => m.WorldCanvas),
  { ssr: false }
);

export default function HomePage() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-[#EAF5F8]">
      <WorldCanvas />
      <WorldHUD />
    </main>
  );
}
