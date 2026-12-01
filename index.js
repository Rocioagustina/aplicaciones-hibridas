import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import routerAPI from './routes/index.js';


dotenv.config();

const app = express();
app.use(express.urlencoded());
app.use(express.json());
app.use(express.static('public'));



const port = process.env.PORT;
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI);

connectDB();



app.get('/', (request, response) => {
    response.send('Hola Express.js');
})

routerAPI(app);

app.listen(port, (error) => {
    if (error) {
        console.error('Error al iniciar el servidor:', error.message);
        return;
    }
    console.log(`Servidor Web en el Puerto ${port}`);
})