import "reflect-metadata";
import "dotenv/config";
import { AppDataSource } from "./data-source";
import app from "./app";

const port = Number(process.env.PORT) || 4000;
AppDataSource.initialize()
  .then(() => {
    console.log("Database kafe_db terhubung.");
    app.listen(port, () => console.log(`API berjalan di http://localhost:${port}`));
  })
  .catch((error) => {
    console.error("Gagal menghubungkan database:", error);
    process.exit(1);
  });
