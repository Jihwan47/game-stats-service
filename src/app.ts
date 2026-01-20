// main entry endpoint
import express, { Express } from "express";


// Initialize Express application
const app: Express = express();

// built-in function which parse incoming request bodies with Json
app.use(express.json());

// telling exprees that (path, router)
// every incoming req from this path will be handled by this router
// base path


export default app;