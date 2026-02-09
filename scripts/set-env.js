const fs = require('fs');
const path = require('path');

// Carrega .env local se existir (desenvolvimento)
try {
  require('dotenv').config({ path: path.join(process.cwd(), '.env') });
} catch {
  // dotenv opcional
}

const apiUrl = process.env.API_URL || 'http://localhost:3001';
const outPath = path.join(process.cwd(), 'src', 'app', 'env.ts');

const content = `// Gerado em build - não editar. Use .env ou variável API_URL no deploy.
export const API_URL = '${apiUrl.replace(/'/g, "\\'")}';
`;

fs.writeFileSync(outPath, content, 'utf-8');
console.log('env.ts gerado com API_URL:', apiUrl);
