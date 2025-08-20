import express from 'express'; import http from 'http'; import cors from 'cors'; import dotenv from 'dotenv'; import helmet from 'helmet'; import morgan from 'morgan'; import rateLimit from 'express-rate-limit';
import { Server } from 'socket.io';
dotenv.config();
const app = express(); const server=http.createServer(app); const io=new Server(server,{cors:{origin:process.env.CLIENT_URL}});
app.use(cors({origin:process.env.CLIENT_URL})); app.use(helmet()); app.use(morgan('dev')); app.use(express.json()); app.use(rateLimit({windowMs:60000,limit:180}));
app.get('/api/health',(_,res)=>res.json({ok:true}));
server.listen(process.env.PORT||5000,()=>console.log('API on '+(process.env.PORT||5000)));
