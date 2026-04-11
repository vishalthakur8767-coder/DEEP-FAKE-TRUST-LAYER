import { ScannerForm } from "@/components/Scanner";

export default function Home() {
  return (
    <div className="min-h-[100dvh] w-full cyber-grid bg-background flex flex-col items-center justify-center p-4 sm:p-8">
      <ScannerForm />
    </div>
  );
}
