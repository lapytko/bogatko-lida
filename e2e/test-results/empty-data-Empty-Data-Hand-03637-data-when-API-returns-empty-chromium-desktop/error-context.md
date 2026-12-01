# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: empty-data.spec.ts >> Empty Data Handling (Отсутствие опубликованных данных) >> should show fallback data when API returns empty
- Location: tests\empty-data.spec.ts:17:3

# Error details

```
TypeError: Cannot open database because the directory does not exist
```

# Test source

```ts
  60  |     return response.json();
  61  |   }
  62  | 
  63  |   async getTraining() {
  64  |     const response = await this.page.request.get('http://localhost:1337/api/training-courses?filters[isActive][$eq]=true&sort=sortOrder:asc&populate[image]=*&populate[program]=*');
  65  |     return response.json();
  66  |   }
  67  | 
  68  |   async getFaqs() {
  69  |     const response = await this.page.request.get('http://localhost:1337/api/faqs?filters[isActive][$eq]=true&sort=sortOrder:asc');
  70  |     return response.json();
  71  |   }
  72  | 
  73  |   async checkApiHealth() {
  74  |     try {
  75  |       const response = await this.page.request.get('http://localhost:1337/api/homepage', { timeout: 5000 });
  76  |       return response.ok();
  77  |     } catch {
  78  |       return false;
  79  |     }
  80  |   }
  81  | }
  82  | 
  83  | export class VisualHelper {
  84  |   private snapshotsDir: string;
  85  |   private baselineDir: string;
  86  | 
  87  |   constructor(private page: Page) {
  88  |     this.snapshotsDir = path.join(__dirname, 'snapshots');
  89  |     this.baselineDir = path.join(__dirname, 'baseline');
  90  |     this.ensureDirs();
  91  |   }
  92  | 
  93  |   private ensureDirs() {
  94  |     if (!fs.existsSync(this.snapshotsDir)) fs.mkdirSync(this.snapshotsDir, { recursive: true });
  95  |     if (!fs.existsSync(this.baselineDir)) fs.mkdirSync(this.baselineDir, { recursive: true });
  96  |   }
  97  | 
  98  |   async takeScreenshot(name: string, options?: { fullPage?: boolean; clip?: { x: number; y: number; width: number; height: number } }) {
  99  |     const filename = `${name}.png`;
  100 |     const filepath = path.join(this.snapshotsDir, filename);
  101 |     await this.page.screenshot({ path: filepath, fullPage: options?.fullPage ?? true, clip: options?.clip });
  102 |     return filepath;
  103 |   }
  104 | 
  105 |   async compareWithBaseline(name: string, threshold = 0.1) {
  106 |     const currentPath = path.join(this.snapshotsDir, `${name}.png`);
  107 |     const baselinePath = path.join(this.baselineDir, `${name}.png`);
  108 | 
  109 |     if (!fs.existsSync(baselinePath)) {
  110 |       fs.copyFileSync(currentPath, baselinePath);
  111 |       return { passed: true, isNew: true, diffPixels: 0 };
  112 |     }
  113 | 
  114 |     const { PNG } = await import('pngjs');
  115 |     const { default: pixelmatch } = await import('pixelmatch');
  116 | 
  117 |     const currentImg = PNG.sync.read(fs.readFileSync(currentPath));
  118 |     const baselineImg = PNG.sync.read(fs.readFileSync(baselinePath));
  119 | 
  120 |     if (currentImg.width !== baselineImg.width || currentImg.height !== baselineImg.height) {
  121 |       return { passed: false, isNew: false, diffPixels: -1, reason: 'Dimension mismatch' };
  122 |     }
  123 | 
  124 |     const diff = new PNG({ width: currentImg.width, height: currentImg.height });
  125 |     const diffPixels = pixelmatch(currentImg.data, baselineImg.data, diff.data, currentImg.width, currentImg.height, { threshold });
  126 | 
  127 |     const diffPath = path.join(this.snapshotsDir, `${name}-diff.png`);
  128 |     fs.writeFileSync(diffPath, PNG.sync.write(diff));
  129 | 
  130 |     const totalPixels = currentImg.width * currentImg.height;
  131 |     const diffRatio = diffPixels / totalPixels;
  132 | 
  133 |     return {
  134 |       passed: diffRatio <= threshold,
  135 |       isNew: false,
  136 |       diffPixels,
  137 |       diffRatio,
  138 |       diffPath,
  139 |     };
  140 |   }
  141 | 
  142 |   async updateBaseline(name: string) {
  143 |     const currentPath = path.join(this.snapshotsDir, `${name}.png`);
  144 |     const baselinePath = path.join(this.baselineDir, `${name}.png`);
  145 |     if (fs.existsSync(currentPath)) {
  146 |       fs.copyFileSync(currentPath, baselinePath);
  147 |     }
  148 |   }
  149 | }
  150 | 
  151 | export class DbHelper {
  152 |   private dbPath: string;
  153 | 
  154 |   constructor() {
  155 |     this.dbPath = path.join(__dirname, '../backend/.tmp/data.db');
  156 |   }
  157 | 
  158 |   async resetDatabase() {
  159 |     const Database = (await import('better-sqlite3')).default;
> 160 |     const db = new Database(this.dbPath);
      |                ^ TypeError: Cannot open database because the directory does not exist
  161 | 
  162 |     const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all() as { name: string }[];
  163 | 
  164 |     for (const table of tables) {
  165 |       if (!table.name.startsWith('knex_') && !table.name.startsWith('strapi_')) {
  166 |         db.prepare(`DELETE FROM ${table.name}`).run();
  167 |       }
  168 |     }
  169 | 
  170 |     db.close();
  171 |   }
  172 | 
  173 |   async seedDatabase() {
  174 |     const { spawn } = await import('child_process');
  175 |     return new Promise<void>((resolve, reject) => {
  176 |       const proc = spawn('npm', ['run', 'db:seed'], {
  177 |         cwd: path.join(__dirname, '../backend'),
  178 |         stdio: 'inherit',
  179 |         shell: true,
  180 |       });
  181 |       proc.on('close', (code) => {
  182 |         if (code === 0) resolve();
  183 |         else reject(new Error(`Seed failed with code ${code}`));
  184 |       });
  185 |     });
  186 |   }
  187 | 
  188 |   async createFullAccessToken() {
  189 |     const { spawn } = await import('child_process');
  190 |     return new Promise<string>((resolve, reject) => {
  191 |       const proc = spawn('npx', ['strapi', 'token:create', '--name=Test Full Access', '--description=Test token for e2e', '--type=full-access', '--lifetime=0'], {
  192 |         cwd: path.join(__dirname, '../backend'),
  193 |         stdio: ['pipe', 'pipe', 'pipe'],
  194 |         shell: true,
  195 |       });
  196 | 
  197 |       let stdout = '';
  198 |       proc.stdout?.on('data', (data) => { stdout += data.toString(); });
  199 |       proc.on('close', (code) => {
  200 |         if (code === 0) {
  201 |           const match = stdout.match(/Token: ([\w-]+)/);
  202 |           if (match) resolve(match[1]);
  203 |           else reject(new Error('Token not found in output'));
  204 |         } else {
  205 |           reject(new Error(`Failed to create token`));
  206 |         }
  207 |       });
  208 |     });
  209 |   }
  210 | }
  211 | 
  212 | export { expect } from '@playwright/test';
```