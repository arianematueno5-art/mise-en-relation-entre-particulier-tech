import app from "./app"
// import { config } from "./config/config";
import dotenv from "dotenv"

dotenv.config();
const PORT = Number(process.env.PORT) || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
});
