// A stand-in for the CRM webhook during end-to-end tests: accepts any POST and answers 200.
import { createServer } from "node:http";

const port = Number(process.argv[2] ?? 3299);
createServer((request, response) => {
  request.resume();
  request.on("end", () => {
    response.writeHead(request.method === "POST" ? 200 : 204).end();
  });
}).listen(port, "127.0.0.1", () => console.log(`Webhook stub listening on ${port}`));
