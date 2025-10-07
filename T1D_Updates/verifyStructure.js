const fs = require('fs');
const path = require('path');

const expectedStructure = [
    'manifest.json',
    'background.js',
    'content.js',
    'popup.html',
    'popup.js',
    'styles/popup.css',
    'icons/blood.png',

];

function checkFileExists(filePath) {
    return new Promise((resolve, reject) => {
        fs.access(filePath, fs.constants.F_OK, (err) => {
            if (err) {
                reject(`${filePath} does not exist`);
            } else {
                resolve(`${filePath} exists`);
            }
        });
    });
}

async function verifyStructure() {
    const promises = expectedStructure.map(file => {
        const filePath = path.join(__dirname, file);
        return checkFileExists(filePath).catch(err => err);
    });

    const results = await Promise.all(promises);
    results.forEach(result => console.log(result));
}

verifyStructure();