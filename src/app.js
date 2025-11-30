import express from "express";
import apiRoutes from "./routes/apiRoutes.js";

const app = express();

// Middleware -> kode yang dijalankan sebelum route diproses 
// singkatnya gini client → server → middleware → route → controller → data.json → response


app.use(express.json());

// semua route yang ada di apiRoutes.js akan “dimulai” dengan prefix /api
// contohnya :app.use("/josh", apiRoutes);
// Maka -> GET http://localhost:3000/josh/books

app.use("/api", apiRoutes);


//mengekspor instance Express (app) supaya bisa dipakai di file lain yaitu server.js
export default app;
