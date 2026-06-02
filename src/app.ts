import express, {Application,Request,Response,NextFunction
} from "express";
import { ZodError } from "zod";

import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import logger from "./config/logger";

// Routes
import userRoutes from "./routes/users.routes";
import authRoutes from "./routes/auth.routes";

const app: Application = express();


// Middlewares
// Sécurité
app.use(helmet());

// Autoriser les requêtes externes (React dev server)
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:3001"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Parser JSON
app.use(express.json());

// Parser formulaire
app.use(express.urlencoded({ extended: true }));

// Parser cookies
app.use(cookieParser());


// Logger HTTP
app.use(
  morgan("combined", {
    stream: {
      write: (message: string) => logger.info(message.trim())
    }
  })
);


// Routes
// Route principale
app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Bienvenue sur l'API"
  });
});

// Route santé
app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    message: "Hello everyone"
  });
});

// Routes utilisateurs
app.use("/api/users", userRoutes);
app.use("/users", userRoutes);

// Routes authentification et tokens
app.use("/api/auth", authRoutes);
app.use("/auth", authRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    message: "Route introuvable",
  });
});

app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  if (
    error instanceof SyntaxError &&
    "body" in error &&
    error.message.includes("Unexpected end of JSON input")
  ) {
    return res.status(400).json({
      message: "JSON invalide ou vide. Verifie le body envoye depuis Insomnia.",
    });
  }

  if (error instanceof ZodError) {
    return res.status(400).json({
      message: "Donnees invalides",
      errors: error.issues,
    });
  }

  logger.error(error.message, error);

  return res.status(500).json({
    message: error.message || "Erreur serveur",
  });
});


// Lancement serveur (géré par server.ts)

export default app;
