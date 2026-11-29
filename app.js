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
}).listen(800,()=>console.log('http://localhost:800'));


//import and exports and renaming
import {add,subract} from './math.js'
console.log(add(2,3))
console.log(subract(9,5))
//? on renaming what is the point of renaming here if the function being used is the same from the other file on maths
import{add as sum} from './math.js'
console.log(sum(10,10))

import * as math from './math.js'

console.log(math.add(110,10))
console.log(math.multiply(4,4))
console.log(math.divide(500,10))
console.log(subract(50,10))
