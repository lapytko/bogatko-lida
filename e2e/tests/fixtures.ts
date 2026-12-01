import { test as base, Page, BrowserContext } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface TestFixtures {
  apiHelper: ApiHelper;
  visualHelper: VisualHelper;
  dbHelper: DbHelper;
}

export const test = base.extend<TestFixtures>({
  apiHelper: async ({ page }, use) => {
    const helper = new ApiHelper(page);
    await use(helper);
  },
  visualHelper: async ({ page }, use) => {
    const helper = new VisualHelper(page);
    await use(helper);
  },
  dbHelper: async ({}, use) => {
    const helper = new DbHelper();
    await use(helper);
  },
});

export class ApiHelper {
  constructor(private page: Page) {}

  async getHomepage() {
    const response = await this.page.request.get('http://localhost:1337/api/homepage?populate=*');
    return response.json();
  }

  async getSiteSettings() {
    const response = await this.page.request.get('http://localhost:1337/api/site-setting?populate=*');
    return response.json();
  }

  async getServices() {
    const response = await this.page.request.get('http://localhost:1337/api/services?filters[isActive][$eq]=true&sort=sortOrder:asc&populate[image]=*');
    return response.json();
  }

  async getPortfolio() {
    const response = await this.page.request.get('http://localhost:1337/api/portfolio-works?filters[isActive][$eq]=true&sort=sortOrder:asc&populate[beforeImage]=*&populate[afterImage]=*');
    return response.json();
  }

  async getGallery() {
    const response = await this.page.request.get('http://localhost:1337/api/gallery-images?filters[isActive][$eq]=true&sort=sortOrder:asc&populate[image]=*');
    return response.json();
  }

  async getReviews() {
    const response = await this.page.request.get('http://localhost:1337/api/reviews?filters[isActive][$eq]=true&sort=sortOrder:asc');
    return response.json();
  }

  async getTraining() {
    const response = await this.page.request.get('http://localhost:1337/api/training-courses?filters[isActive][$eq]=true&sort=sortOrder:asc&populate[image]=*&populate[program]=*');
    return response.json();
  }

  async getFaqs() {
    const response = await this.page.request.get('http://localhost:1337/api/faqs?filters[isActive][$eq]=true&sort=sortOrder:asc');
    return response.json();
  }

  async checkApiHealth() {
    try {
      const response = await this.page.request.get('http://localhost:1337/api/homepage', { timeout: 5000 });
      return response.ok();
    } catch {
      return false;
    }
  }
}

export class VisualHelper {
  private snapshotsDir: string;
  private baselineDir: string;

  constructor(private page: Page) {
    this.snapshotsDir = path.join(__dirname, 'snapshots');
    this.baselineDir = path.join(__dirname, 'baseline');
    this.ensureDirs();
  }

  private ensureDirs() {
    if (!fs.existsSync(this.snapshotsDir)) fs.mkdirSync(this.snapshotsDir, { recursive: true });
    if (!fs.existsSync(this.baselineDir)) fs.mkdirSync(this.baselineDir, { recursive: true });
  }

  async takeScreenshot(name: string, options?: { fullPage?: boolean; clip?: { x: number; y: number; width: number; height: number } }) {
    const filename = `${name}.png`;
    const filepath = path.join(this.snapshotsDir, filename);
    await this.page.screenshot({ path: filepath, fullPage: options?.fullPage ?? true, clip: options?.clip });
    return filepath;
  }

  async compareWithBaseline(name: string, threshold = 0.1) {
    const currentPath = path.join(this.snapshotsDir, `${name}.png`);
    const baselinePath = path.join(this.baselineDir, `${name}.png`);

    if (!fs.existsSync(baselinePath)) {
      fs.copyFileSync(currentPath, baselinePath);
      return { passed: true, isNew: true, diffPixels: 0 };
    }

    const { PNG } = await import('pngjs');
    const { default: pixelmatch } = await import('pixelmatch');

    const currentImg = PNG.sync.read(fs.readFileSync(currentPath));
    const baselineImg = PNG.sync.read(fs.readFileSync(baselinePath));

    if (currentImg.width !== baselineImg.width || currentImg.height !== baselineImg.height) {
      return { passed: false, isNew: false, diffPixels: -1, reason: 'Dimension mismatch' };
    }

    const diff = new PNG({ width: currentImg.width, height: currentImg.height });
    const diffPixels = pixelmatch(currentImg.data, baselineImg.data, diff.data, currentImg.width, currentImg.height, { threshold });

    const diffPath = path.join(this.snapshotsDir, `${name}-diff.png`);
    fs.writeFileSync(diffPath, PNG.sync.write(diff));

    const totalPixels = currentImg.width * currentImg.height;
    const diffRatio = diffPixels / totalPixels;

    return {
      passed: diffRatio <= threshold,
      isNew: false,
      diffPixels,
      diffRatio,
      diffPath,
    };
  }

  async updateBaseline(name: string) {
    const currentPath = path.join(this.snapshotsDir, `${name}.png`);
    const baselinePath = path.join(this.baselineDir, `${name}.png`);
    if (fs.existsSync(currentPath)) {
      fs.copyFileSync(currentPath, baselinePath);
    }
  }
}

export class DbHelper {
  private dbPath: string;

  constructor() {
    this.dbPath = path.join(__dirname, '../backend/.tmp/data.db');
  }

  async resetDatabase() {
    if (process.env.ALLOW_LEGACY_DB_SCRIPTS !== '1') {
      throw new Error('DbHelper.resetDatabase() выполняет DELETE FROM по всем таблицам и может удалить контент. См. backend/scripts/LEGACY_README.md. Используйте восстановление копии из _audit/baseline.');
    }
    const Database = (await import('better-sqlite3')).default;
    const db = new Database(this.dbPath);

    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all() as { name: string }[];

    for (const table of tables) {
      if (!table.name.startsWith('knex_') && !table.name.startsWith('strapi_')) {
        db.prepare(`DELETE FROM ${table.name}`).run();
      }
    }

    db.close();
  }

  async seedDatabase() {
    const { spawn } = await import('child_process');
    return new Promise<void>((resolve, reject) => {
      const proc = spawn('npm', ['run', 'db:seed'], {
        cwd: path.join(__dirname, '../backend'),
        stdio: 'inherit',
        shell: true,
      });
      proc.on('close', (code) => {
        if (code === 0) resolve();
        else reject(new Error(`Seed failed with code ${code}`));
      });
    });
  }

  async createFullAccessToken() {
    const { spawn } = await import('child_process');
    return new Promise<string>((resolve, reject) => {
      const proc = spawn('npx', ['strapi', 'token:create', '--name=Test Full Access', '--description=Test token for e2e', '--type=full-access', '--lifetime=0'], {
        cwd: path.join(__dirname, '../backend'),
        stdio: ['pipe', 'pipe', 'pipe'],
        shell: true,
      });

      let stdout = '';
      proc.stdout?.on('data', (data) => { stdout += data.toString(); });
      proc.on('close', (code) => {
        if (code === 0) {
          const match = stdout.match(/Token: ([\w-]+)/);
          if (match) resolve(match[1]);
          else reject(new Error('Token not found in output'));
        } else {
          reject(new Error(`Failed to create token`));
        }
      });
    });
  }
}

export { expect } from '@playwright/test';