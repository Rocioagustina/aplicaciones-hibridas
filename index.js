import express from 'express';
import dotenv from 'dotenv';


dotenv.config();

const app = express();
app.use(express.urlencoded());
app.use(express.static('public'));



const port = process.env.PORT;

app.get('/', (request, response) => {
    response.send('Hola Express.js');
})

app.listen(port, () => {
    console.log(`Servidor Web en el Puerto ${port}`);
    //ctrl c detenemos el proceso
})