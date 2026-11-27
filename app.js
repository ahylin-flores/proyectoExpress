// Importamos Express
const express = require('express')
const app = express()
const port = 3000

// Ruta principal: responde cuando se visita http://localhost:3000/
app.get('/', (req, res) => {
  // CAMBIA "TU NOMBRE" por tu nombre real
  res.send('¡Hola 24040312!')
})

// Iniciamos el servidor
app.listen(port, () => {
  console.log(`App de ejemplo escuchando en http://localhost:${port}`)
})
