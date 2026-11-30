/**
 export makes the file available to others
 default marks it as the main file
 function greet is declared and has the input as name
 */
/*
export default function sayHi(name) {
    return `Hello, ${name}!`
}
    */
export default function greet(name) {
    return `Good Night, ${name}!`
}
export const shout = (name) => `Good Night, ${name.toUpperCase()}!`