import { Router } from "express";
import { createArticle, deleteArticle, getArticle, getListOfArticles, updateArticle } from "./articles.service.js";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const article = await createArticle(req.body);

    res.status(201).json({ success: true, message: "Article created successfully!", article });
  } catch (error) {
    res.status(error.cause || 500).json({ success: false, message: error.message });
  }
});

router.get("/articles", async (req, res, next) => {
  try {
    const { limit, order } = req.query;
    const article = await getListOfArticles(limit, order);

    res.status(200).json({ success: true, message: "Articles found successfully!", article });
  } catch (error) {
    res.status(error.cause || 500).json({ success: false, message: error.message });
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = req.params.id;
    const article = await getArticle(id);
    if (!article) throw new Error("Article not found.", { cause: 404 });

    res.status(200).json({ success: true, message: "Article found!", article });
  } catch (error) {
    res.status(error.cause || 500).json({ success: false, message: error.message });
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = req.params.id;
    const article = await deleteArticle(id);
    if (article.deletedCount == 0) throw new Error("Article not found.", { cause: 404 });

    res.status(200).json({ success: true, message: "Article deleted successfully!", article });
  } catch (error) {
    res.status(error.cause || 500).json({ success: false, message: error.message });
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const id = req.params.id;
    const article = await updateArticle(id, req.body);
    if (article.deletedCount == 0) throw new Error("Article not found.", { cause: 404 });

    res.status(200).json({ success: true, message: "Article updated successfully!", article });
  } catch (error) {
    res.status(error.cause || 500).json({ success: false, message: error.message });
  }
});

export default router;
