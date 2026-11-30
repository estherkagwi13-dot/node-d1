//import{add,subtract,divide} from './maths.js'
import * as  operations from './maths.js'
import printResult from './printResult.js'
printResult('Sum', operations.add(2,3))
printResult('Diffrence', operations.subtract(3,3))  
printResult('product',operations.multiply(2,2))
printResult('quotient', operations.divide(2,2))
/*
console.log(operations.add(2, 3))
console.log(operations.subtract(4, 3))
console.log(operations.divide(10,2))
*/