import SidebarNav from "../components/SidebarNav";

export default function Layout({ children }) {
  return (
    <div className="flex">
      <SidebarNav />
      <main className="flex-1 bg-slate-900 min-h-screen p-6">{children}</main>
    </div>
  );
}
