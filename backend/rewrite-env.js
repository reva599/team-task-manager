import fs from 'fs';
const path = '.env';
let content = fs.readFileSync(path, 'utf8');
content = content.replace(/MONGODB_URI=.*(?:\r?\n|$)/, 'MONGODB_URI=mongodb://revant:revanth18@ac-bme7vmd-shard-00-00.itgds50.mongodb.net:27017,ac-bme7vmd-shard-00-01.itgds50.mongodb.net:27017,ac-bme7vmd-shard-00-02.itgds50.mongodb.net:27017/team-task-manager?ssl=true&replicaSet=atlas-tmkw5f-shard-0&authSource=admin&retryWrites=true&w=majority\n');
fs.writeFileSync(path, content, 'utf8');
console.log('Updated .env');
