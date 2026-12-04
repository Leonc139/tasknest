import { Link, Outlet } from "react-router"

const container = "mx-auto w-full max-w-3xl px-4";

function Layout() {
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="border-b border-gray-200 bg-white">
                <div className={`${container} py-3`}>
                    <Link to="/" className="text-xl font-bold text-blue-600">
                        Website Test
                    </Link>
                </div>
            </header>
            <main className={`${container} py-4`}>
                <Outlet />
            </main>
        </div>
    )
}

export default Layout
