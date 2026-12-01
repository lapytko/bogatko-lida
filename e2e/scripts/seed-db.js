import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const backendDir = path.join(__dirname, '../backend');

console.log('Seeding database...');

const proc = spawn('npm', ['run', 'db:seed'], {
  cwd: backendDir,
  stdio: 'inherit',
  shell: true,
  env: {
    ...process.env,
    NODE_ENV: 'development',
  },
});

proc.on('close', (code) => {
  if (code === 0) {
    console.log('Database seeded successfully!');
    process.exit(0);
  } else {
    console.error(`Seeding failed with code ${code}`);
    process.exit(code || 1);
  }
});