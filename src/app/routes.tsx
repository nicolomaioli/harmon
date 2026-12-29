import { Link, Route, Routes } from "react-router";
import { Layout } from "./layout";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={<p className="text-muted-foreground">A workspace for exploring music theory.</p>}
        />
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
