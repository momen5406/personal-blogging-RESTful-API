import { ObjectId } from "mongodb";
import { Article } from "../../database/models/article.model.js";

export const createArticle = async (data) => {
  const article = {
    title: data.title,
    description: data.description,
    body: data.body,
    tags: data.tags,
    createdAt: new Date(),
  };
  return await Article.insertOne(article);
};

export const getArticle = async (id) => {
  return await Article.findOne({ _id: new ObjectId(id) });
};

export const deleteArticle = async (id) => {
  return await Article.deleteOne({ _id: new ObjectId(id) });
};

export const updateArticle = async (id, data) => {
  return await Article.updateOne({ _id: new ObjectId(id) }, { $set: data });
};

export const getListOfArticles = async (limit, sort) => {
  const sortValue = sort == "asc" ? 1 : -1;
  const cursor = await Article.find().limit(parseInt(limit)).sort({ createdAt: sortValue });
  return await cursor.toArray();
};
