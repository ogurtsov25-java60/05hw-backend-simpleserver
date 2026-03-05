import http from 'node:http';
import dotenv from 'dotenv';

dotenv.config();

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    const name = new URL(req.url, "http://localhost:9000")
        .searchParams.get("name") || ""
    res.end(`Hello ${name}`);
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`)});

