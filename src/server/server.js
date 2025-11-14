import express from 'express'
// const path = require('path')

// const express = require('express')
import path from 'path'

export const startServer = (options) => {
    const { port, public_path = 'public'} = options
   
    const app = express()

    //para poder user middlewares se usa la palabra use
    app.use(express.static(public_path)) // contenido estatico que ponemos disponible

    app.get('/prueba', (req, res) => {
        // console.log(path);
        
        const indexPath = path.join(__dirname + `../../${public_path}/index.html`)
        res.sendFile(indexPath)

        // console.log('Despues del: ',indexPath);
    })

    app.listen(port, () => {
        console.log(`Escuchando en el puerto ${port}`);
        
    })
    
}

// module.exports = {
//     startServer
// }