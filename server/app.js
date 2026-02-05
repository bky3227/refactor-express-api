import express from "express";
import cors from "cors";
import { client } from "./utils/db.js";
import { port } from "./config.js";
import productsRouter from "./routes/products.js";

const init = async () => {
  await client.connect();

  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use("/products", productsRouter);

  app.get("/", (req, res) => {
    res.send("Hello World!");
  });

  app.listen(port, () => {
    console.log(`Server is running at port ${port}`);
  });
};

init();
