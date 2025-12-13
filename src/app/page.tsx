import Header from "../components/ui/header";
import Sidebar from "../components/ui/sidebar";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center w-full"></main>
      </div>
    </div>
  );
}
