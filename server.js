// ================== IMPORTS ==================
require("dotenv").config()
const express = require("express");
const http = require("http");
const path = require("path");
const session = require("express-session");
const passport = require("passport");
const mongoose = require("mongoose");
const morgan = require("morgan");
const flash = require("connect-flash")
const sharedsession = require("express-socket.io-session");
const sessionConfig = require("./config/session");
// ================== APP INIT ==================
const app = express();
const server = http.createServer(app);

// Socket.IO
const { Server } = require("socket.io");
const io = new Server(server);

// ================== CONFIG ==================
require("./config/db");          // DB connection
require("./config/passport");    // Passport config

// ================== MIDDLEWARE ==================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
// Static files
app.use(express.static(path.join(__dirname, "public")));

require("./config/passport");

// Session
const sessionMiddleWare = session(sessionConfig)
app.use(sessionMiddleWare);

app.use(flash())

// Passport
app.use(passport.initialize());
app.use(passport.session());


io.use(sharedsession(sessionMiddleWare, {
  autoSave: true
}));

// ================== VIEW ENGINE ==================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use((req, res, next) => {
  const success = req.flash("success");
  const error = req.flash("error");

  
  res.locals.currentUrl = req.path;
  res.locals.previousUrl = req.get("Referrer") ? new URL(req.get("Referrer")).pathname : "/";
  res.locals.success = success;
  res.locals.error = error;

  next();
});

// ================== ROUTES ==================
app.use("/", require("./routes/auth.routes"));
app.use("/api", require("./routes/api.routes"));
app.use("/", require("./routes/user.routes"));
app.use("/chat", require("./routes/chat.routes"));
app.use("/requests", require("./routes/request.routes"));


// ================== SOCKET ==================
require("./sockets/chat.socket")(io, {cors: {origin: "*", credentials: true}, transports: ["websocket"]});

// ================== BASIC ROUTE ==================
app.get("/", (req, res) => {
  res.redirect("/login");
});

// ================== SERVER ==================
const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});