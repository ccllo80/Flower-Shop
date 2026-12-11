"use client";

export default function HomePage() {
  return (
    <main className="fixed inset-0 h-[100dvh] w-full overflow-hidden bg-black">
      <iframe
        src="/apogee/"
        title="Flower — Apogee 3D Garden"
        className="absolute inset-0 h-full w-full border-0"
        allow="accelerometer; gyroscope"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </main>
  );
}
