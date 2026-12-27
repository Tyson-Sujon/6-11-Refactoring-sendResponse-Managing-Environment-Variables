import { createServer, Server, IncomingMessage, ServerResponse } from "http";
import routeHandler from "./routes/route";
import config from "./config";

const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    // console.log("request: ",req) //GET ; // POST;
    // console.log("Response: ",res);
    // console.log(req.url);
    // console.log(req.method);
    routeHandler(req, res);
  },
);
server.listen(config.port, () => {
  console.log(`server is running on the port ${config.port}`);
});
