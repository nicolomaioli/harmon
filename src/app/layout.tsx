import { Outlet } from "react-router";
import { Navbar } from "./navbar";

export function Layout() {
  return (
    <div className="min-h-svh">
      <Navbar />
      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <Outlet />
      </main>
    </div>
  );
}
