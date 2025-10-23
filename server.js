const express = require('express')
const path = require ('path')
const apiroutes = require ('./api/routes')
const app = express()

app.use(express.static(path.join(__dirname, 'public')))
app.use(express.json());// permet d'accpter d'autre langage si non possible
app.use('/api', apiroutes)



app.listen(3000,() => {
    console.log("serveur lancé sur http://localhost:3000");
})