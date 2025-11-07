// import json server
const jsonServer = require('json-server')

// create an server app
const server = jsonServer.create()
// create route for db.json
const router = jsonServer.router('db.json')
// create middleware -
const middleware = jsonServer.defaults()
// create port for running app
const PORT = 3000
//part of server 
server.use(middleware)
server.use(router)

server.listen(PORT,()=>{
    console.log("Server Started");
})