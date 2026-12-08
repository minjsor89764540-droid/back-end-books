
import { BOOKS } from "./books.js";
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("nomnuud");
});

app.get("/books", (req, res) => {
  const { genre, maxPrice } = req.query;

  let result = BOOKS;

  if (genre) {
    result = result.filter((book) => book.genre === genre);
  }

  if (maxPrice) {
    result = result.filter(
      (book) => book.price <= Number(maxPrice)
    );
  }

  res.json(result);
});

app.get("/books/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * BOOKS.length);

  const randomBook = BOOKS[randomIndex];

  res.json(randomBook);
});

app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  const book = BOOKS.find((book) => book.id === id);

  if (!book) {
    return res.status(404).json({
      message: "Ном олдсонгүй",
    });
  }

  res.json(book);
});

app.listen(4000, () => {
  console.log("http://localhost:4000");
});
