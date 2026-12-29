import { Link, Outlet } from "react-router";

export function Layout() {
  return (
    <div className="mx-auto min-h-svh max-w-4xl px-6 py-8">
      <header className="mb-12 border-b pb-4">
        <Link to="/" className="text-lg font-semibold">
          Harmon
        </Link>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
