import { Button } from "@/components/ui/Button";
import { logout } from "@/features/auth/actions";
import { getCurrentUser } from "@/lib/auth";

/** Current user and a logout button. Reads the session: render inside `<Suspense>`. */
export async function UserMenu() {
  const user = await getCurrentUser();
  return (
    <div className="space-y-2 border-t border-slate-200 pt-4">
      <div className="px-3">
        <div className="truncate text-sm font-medium text-slate-900">{user.name}</div>
        <div className="truncate text-xs text-slate-500">{user.email}</div>
      </div>
      <form action={logout}>
        <Button type="submit" variant="ghost" className="w-full justify-start">
          Log out
        </Button>
      </form>
    </div>
  );
}

export function UserMenuFallback() {
  return <div className="h-[84px] border-t border-slate-200" />;
}
