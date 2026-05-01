const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'sequence-1');
const files = fs.readdirSync(dir);

files.forEach(file => {
  if (file.startsWith('ezgif-frame-') && file.endsWith('.jpg')) {
    const numStr = file.replace('ezgif-frame-', '').replace('.jpg', '');
    const num = parseInt(numStr, 10);
    const newName = String(num).padStart(4, '0') + '.jpg';
    fs.renameSync(path.join(dir, file), path.join(dir, newName));
  }
});
console.log('Renamed files successfully.');
