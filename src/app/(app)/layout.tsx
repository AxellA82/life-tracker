import { Suspense, type ReactNode } from "react";
import { SidebarNav, SidebarNavFallback } from "@/components/Sidebar";
import { UserMenu, UserMenuFallback } from "@/components/UserMenu";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 flex h-screen w-56 shrink-0 flex-col border-r border-slate-200 bg-white p-4">
        <div className="mb-6 px-3 text-lg font-semibold text-slate-900">Life Tracker</div>
        <div className="flex-1">
          <Suspense fallback={<SidebarNavFallback />}>
            <SidebarNav />
          </Suspense>
        </div>
        <Suspense fallback={<UserMenuFallback />}>
          <UserMenu />
        </Suspense>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
