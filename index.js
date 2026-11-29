import express from 'express';

const app = express();
const port = 3000;

app.get('/', (request, response) => {
    response.send('Hola Express.js');
})

app.listen(port, () => {
    console.log(`Servidor Web en el Puerto ${port}`);
    //ctrl c detenemos el proceso
})