import { Link, Route, Routes } from "react-router";
import { ChordFinder } from "@/pages/chord-finder/chord-finder";
import { Home } from "@/pages/home/home";
import { Layout } from "./layout";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="chord-finder" element={<ChordFinder />} />
        <Route
          path="*"
          element={
            <>
              <h1 className="mb-4 text-xl font-semibold">Page not found</h1>
              <Link to="/" className="underline">
                Back to home
              </Link>
            </>
          }
        />
      </Route>
    </Routes>
  );
}
