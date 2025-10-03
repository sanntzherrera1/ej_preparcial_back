const express = require('express');
const app = express();
const PORT = 3000;
const HOSTNAME = '127.0.0.1';

const empleados = require('./recursos/info');

app.get('/', (req, res) => {
    res.setHeader('Content-Type', 'text/plain');
    res.status(200);
    res.send('Hola Mundo ');
});

app.get('/api/empleados',(req,res)=>{
    
    res.setHeader('Content-Type', 'application/json');
    res.status(200);
    res.send((JSON.stringify(empleados)));
    console.log(empleados);
});




app.listen(PORT,HOSTNAME,()=>{
    console.log(`Server corriendo en http://${HOSTNAME}:${PORT}/`);
})
