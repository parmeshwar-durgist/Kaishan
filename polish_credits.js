const fs = require('fs');

const oldPatterns = [
    /&copy; 2026 develope by parmeshwar durgist/g,
    /© 2026 develope by parmeshwar durgist/g,
    /&copy; 2026 develop by parmeshwar durgist/g,
    /© 2026 develop by parmeshwar durgist/g
];
const newText = '&copy; 2026 Developed by <span class="text-white fw-bold">Parmeshwar Durgist</span>';

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let updated = false;

    oldPatterns.forEach(pattern => {
        if (content.match(pattern)) {
            content = content.replace(pattern, newText);
            updated = true;
        }
    });

    if (updated) {
        fs.writeFileSync(file, content);
        console.log(`Polished credits in ${file}`);
    } else {
        console.log(`No match in ${file}`);
    }
});
