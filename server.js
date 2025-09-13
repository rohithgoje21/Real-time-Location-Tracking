const express = require("express");
const path = require("path");
const socketio = require("socket.io");
const http = require("http");

const app = express();
const port = 8080;

const server = http.createServer(app);
const io = socketio(server);

app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index");
});

io.on("connection", function (socket) {
  console.log("Socket connected",socket.id);
  socket.on("send-location", function (data) {
    io.emit("receive-location", { id: socket.id, ...data });
  });
  socket.on("disconnect",function(){
    console.log("Socket disconnected",socket.id)
    io.emit("user-disconnected",socket.id)
  })

});

server.listen(port, () => {
  console.log(`Server connected on port ${port}`);
});
