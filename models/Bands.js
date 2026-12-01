import fs from 'fs/promises';

class Bands {
    bands = [];

    constructor(){
        this.bands = [];
        this.path = './data/bands.json';
        this.loadBands();
    }

    addBands(band){
        if(!band.name || !band.genre || !band.country){
            return;
        }
        const id = crypto.randomUUID();
        band.id = id;
        this.bands.push(band);
        // Escribimos en el disco
        this.saveBands();
        return band.id;
    }

    getBands(){
        return this.bands;
    }

    getBandsById(id){
        const band = this.bands.find( b => b.id === id);
        return band;
    }

    updateBands(id, band){
        const index = this.bands.findIndex( b => b.id === id);
        if( index == -1){
            return 'Not Found';
        }
        if( band.name){
            this.bands[index].name = band.name;
        }
        if( band.genre){
            this.bands[index].genre = band.genre;
        }
        if( band.country){
            this.bands[index].country = band.country;
        }
        this.saveBands();
        return this.bands[index];
    }

    deleteBandsById(id){
        const index = this.bands.findIndex( b => b.id === id);
        if( index == -1){
            return 'Not Found';
        }
        this.bands.splice(index, 1);
        this.saveBands();
        return 'ok';
    }

    async saveBands(){
        const data = JSON.stringify( this.bands, null, 2 );
        await fs.writeFile(this.path, data, 'utf-8');
    }

    async loadBands(){
        try {
            const data = await fs.readFile(this.path, { encoding: 'utf8' });
            this.bands = JSON.parse( data );
        } catch (error) {
            this.bands = [];
        }
    }
}

export default Bands;