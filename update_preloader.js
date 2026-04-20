const fs = require('fs');
const path = require('path');

const oldLoader = `<div id="loader"><div class="spinner"></div></div>`;
const newLoader = `<div id="loader"><img src="assets/img/logo.png" alt="Loading..." class="loader-logo"></div>`;

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    if (content.includes(oldLoader)) {
        content = content.replace(oldLoader, newLoader);
        fs.writeFileSync(file, content);
        console.log(`Updated preloader in ${file}`);
    } else {
        console.log(`No match for old loader in ${file}`);
    }
});
