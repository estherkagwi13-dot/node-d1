import os from 'node:os';
console.log(os.platform());
if (process.platform ==='win32'){
    console.log('Running on windows')
}
