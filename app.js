console.log('hello from node');

const name=process.argv[2]??'friend';
console.log(`welcome ${name}!`);
//watch mode
console.log('hello wait')
console.log('hi')

//asynchronous code
console.log('1. Start')
setTimeout(()=>console.log('3. Done waiting'),1000)
console.log('2. Still working')

//synchronous
/*console.log('try1')
const end=Date.now()+4000
while(Date.now()<end){}
console.log('try2')
console.log('try3')
*/
console.log(typeof global)

//server preview
import http from 'node:http';
http.createServer((req,res)=>{
    res.writeHead(200,{'content-type':'text/plain'});
    res.end('Hello from server');
}).listen(8080,()=>console.log('http://localhost:8080'));

