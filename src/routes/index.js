import { Navigate, Route, Routes } from "react-router";
import { ArticleRoute } from "./articleRoute";

export function AppRouters() {
  return (
    <Routes>
      <Route path="article/*" element={<ArticleRoute />} />
      <Route path="" element={<Navigate to="/article" replace={true} />} />
    </Routes>
  );
}
