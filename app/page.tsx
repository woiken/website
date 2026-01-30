import { ComponentExample } from "@/components/component-example";
import { sourceSerif } from "@/components/fonts";

export default function Page() {
  return (
    <main className="w-dvw h-dvh flex items-center justify-center flex-col bg-gray-900 text-white">
      <h1 className={`text-5xl font-bold ${sourceSerif.className}`}>
        Welcome to Woiken.
      </h1>
      <p>A calm and respectful cloud for everything you want to ship.</p>
      <p>Coming soon.</p>
    </main>
  );
}
