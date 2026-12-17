'use client';
import dynamic from "next/dynamic";

const GlobeVisual = dynamic(
  () => import("../../components/landing/globe"),
  { ssr: false }
);

export default function GlobeTestPage() {
  return (
    <main className="min-h-screen bg-[#0B0D0F] flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-4xl">
        <GlobeVisual />
      </div>
    </main>
  );
}
