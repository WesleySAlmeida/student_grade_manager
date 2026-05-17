import http from 'http';
import { v4 as uuidv4 } from 'uuid';

const port = 3000;
const grades = [
    {
        studentName: 'João',
        subject: 'Matemática',
        grade: 8
    }
]

const server = http.createServer((req, res) => {
    const { method, url } = req;
    let body = '';

    req.on('data', chunk => {
        body += chunk.toString();
    });

    req.on('end', () => {
        if(method === 'GET' && url === '/grades') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(grades));

        } else if (method === 'POST' && url === '/grades') {
            const { studentName, subject, grade } = JSON.parse(body);
            const newGrade = { id: uuidv4(), studentName, subject, grade };
            grades.push(newGrade);
            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(newGrade));

        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Route not found' }));
        }
    })
});

server.listen(port, () => {
    console.log(` Server is running on port ${port}`);
})  