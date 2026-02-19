const http = require("http");
const app = require("./main");

const connectDb = require("./config/db");
require("dotenv").config();
// connect DB
connectDb();

const PORT = process.env.PORT;
const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`server is listning on http://localhost:${PORT}`);
});
