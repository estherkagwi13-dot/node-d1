import sayHi from './greet.js'
console.log(sayHi('Anna Marie'))
import banana from './greet.js'
console.log(banana('fruits'))
/**
 * {shout} is the named export
 */
import greet, { shout } from './greet.js'
console.log(greet('Amina'))
console.log(shout('Amina'))

