import Button from "@/components/ui/button/Button";
import LoadingState from "@/components/ui/LoadingState";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { useMe } from "@/features/auth/hooks/useMe";
import { LogOut } from "lucide-react";
import { Suspense } from "react";
import { Link, Outlet } from "react-router"

const container = "mx-auto w-full max-w-3xl px-4";

function Layout() {
    const { data: user } = useMe();
    const { mutate: logout, isPending } = useLogout();

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
            <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                <div className={`${container} py-3 flex items-center justify-between`}>
                    <Link
                        to="/"
                        className="flex items-center gap-2 text-xl font-bold text-blue-600 dark:text-blue-400"
                    >
                        <img src="/logo.svg" alt="" className="size-6" />
                        TaskNest
                    </Link>

                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        {user && (
                            <>
                                <div className="flex items-center gap-2">
                                    <span
                                        aria-hidden="true"
                                        className="flex size-8 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                                    >
                                        {user.username.charAt(0).toUpperCase()}
                                    </span>
                                    <span className="hidden text-sm font-medium text-gray-700 dark:text-gray-200 sm:inline">
                                        {user.username}
                                    </span>
                                </div>
                                <Button
                                    variant="secondary"
                                    disabled={isPending}
                                    onClick={() => logout()}
                                    className="flex items-center gap-2"
                                >
                                    <LogOut aria-hidden="true" className="size-4" />
                                    {isPending ? "Keluar..." : "Keluar"}
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </header>
            <main className={`${container} py-4`}>
                <Suspense fallback={<LoadingState />}>
                    <Outlet />
                </Suspense>
            </main>
        </div>
    )
}

export default Layout
