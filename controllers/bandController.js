import Bands from "../models/Bands.js";

const gestor = new Bands();

const getBands = (req, res) => {
    const data = gestor.getBands();
    res.json( {message: 'success', data: data });
};

const getBandById = (req, res) => {
    const {id} = req.params;
    const band = gestor.getBandsById(id);
    if(!band){
        res.status(404).json({ message: 'Not Found', data: {}});
        return;
    }
    res.status(200).json( {message: 'success', data: band });
};

const postBand = (req, res) => {
    const {body} = req;
    const {name, genre, country} = body;

    if(!name || !genre || !country){
        return res.status(403).send('Faltan parametros obligatorios');
    }

    console.log( name, genre, country);
    const id = gestor.addBands({
        name,
        genre,
        country
    })
    res.send(` Banda Registrada con el id ${id}`);
};

const putBand = (req, res) => {
    const {id} = req.params;
    const {body} = req;
    const band = gestor.updateBands(id, body);
    if( band == 'Not Found'){
        res.status(404).json({ message: 'Not Found', data: {}});
        return;
    }
    res.status(200).json( {message: 'success', data: band });
};

const deleteBand = (req, res) => {
    const {id} = req.params;
    const status = gestor.deleteBandsById(id);

    if(status == 'Not Found'){
        res.status(404).json({ message: 'Not Found', data: {}});
        return;
    }
    res.status(200).json( {message: 'success', data: {} });
};

export {getBands, getBandById, postBand, putBand, deleteBand};
