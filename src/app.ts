// main entry endpoint
import express, { Express } from "express";
import { retrieveAllPlayer } from "./services/playerServices";
import { retrievePlayerById } from "./services/playerServices";
import { performanceRatingFormula } from "./services/playerServices";

// Initialize Express application
const app: Express = express();

// built-in function which parse incoming request bodies with Json
app.use(express.json());

// healthCheck
interface HealthCheckResponse {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
};
// Using the interface to type your response
app.get("/api/v1/health", (req, res) => {
    // Create a response object that matches our interface
    const healthData: HealthCheckResponse = {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    };

    res.json(healthData);
});

app.get("/api/v1/players", (req,res) => {
    res.send(retrieveAllPlayer());
});

app.get("/api/v1/players/:id", (req,res) => {
    const id = Number(req.params.id);

    const player = retrievePlayerById(id);

    if(!player){
        res.status(404).send("Player is not found.");
        return;
    }

    res.send(player);
});

app.get("/api/v1/players/:id/rating",(req,res) => {
    const id = Number(req.params.id);

    const player = retrievePlayerById(id);

    if(!player){
        res.status(404).send("Player is not found.");
        return;
    }

    const rating = performanceRatingFormula(player);

    res.send(rating);
});


export default app;