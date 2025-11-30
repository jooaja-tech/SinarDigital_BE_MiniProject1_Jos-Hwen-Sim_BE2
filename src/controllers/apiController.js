import fs from "fs";
import path from "path";

const dataPath = path.resolve("data/data.json");

export const getAllBooks = (req, res) => {
  const file = fs.readFileSync(dataPath, "utf8");
  const books = JSON.parse(file);
  res.json(books);
};

export const addBook = (req, res) => {
  const { title, author, year, rating } = req.body;

  if (!title || !author || !year || !rating) {
    return res.status(400).json({ message: "Semua field harus diisi" });
  }

  const file = fs.readFileSync(dataPath, "utf8");
  const books = JSON.parse(file);

  const newBook = {
    id: books.length + 1,
    title,
    author,
    year,
    rating
  };

  books.push(newBook);

  fs.writeFileSync(dataPath, JSON.stringify(books, null, 2));

  res.status(201).json(newBook);
};
