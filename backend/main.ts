import router from "./src/router/task.router";
import express from "express"
import http from "http";
import cors from  "cors"
import { WebSocket, WebSocketServer } from "ws";
const app = express()
app.use(cors())
app.use(express.json())
app.use('/api', router),

app.listen(3001, () => {
    console.log(`Backend running on port 3001`)
})