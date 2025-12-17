import { Route, Routes } from "react-router";
import PageArticles from "../pages/article";
import ArticleEdit from "../pages/article/edit";
import PageEditArticle from "../pages/article/edit";
import PageCreateArticle from "../pages/article/create";

export function ArticleRoute() {
  return (
    <Routes>
      <Route path="/" element={<PageArticles />} />
      <Route path="edit/:articleId" element={<PageEditArticle />} />
      <Route path="create" element={<PageCreateArticle />} />
    </Routes>
  );
}
