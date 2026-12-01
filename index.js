import express from 'express';
import dotenv from 'dotenv';
import routerAPI from './routes/index.js';


dotenv.config();

const app = express();
app.use(express.urlencoded());
app.use(express.static('public'));



const port = process.env.PORT;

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