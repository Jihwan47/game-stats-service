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

// retreive all players
app.get("/api/v1/players", (req,res) => {
    res.send(retrieveAllPlayer());
});

// retrieve player by id
app.get("/api/v1/players/:id", (req,res) => {
    // param id
    const id = Number(req.params.id);

    // saved retrieved player in the const
    const player = retrievePlayerById(id);

    // check if player exists, if not 404 not founjd
    if(!player){
        res.status(404).send("Player is not found.");
        return;
    }

    // Otherwise, response send the player's information
    res.send(player);
});

// retrieve rating of players
app.get("/api/v1/players/:id/rating",(req,res) => {
    // param id
    const id = Number(req.params.id);

    // saved retrieved player in the const
    const player = retrievePlayerById(id);

    // check if player exists or not
    if(!player){
        res.status(404).send("Player is not found.");
        return;
    }

    // if exsits, calculate
    const rating = performanceRatingFormula(player);

    // response send the player's information
    res.send(rating);
});


export default app;