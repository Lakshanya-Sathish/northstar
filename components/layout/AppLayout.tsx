import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface AppLayoutProps {
  children: React.ReactNode;
  title: string;
}

export default function AppLayout({
  children,
  title,
}: AppLayoutProps) {
  return (
    <div className="flex min-h-screen bg-[#F7F4EF]">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex flex-1 flex-col">

        <Topbar title={title} />

        <div className="flex-1 px-12 py-10">
          {children}
        </div>

      </main>

    </div>
  );
}