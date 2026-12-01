import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const API_URL = 'http://localhost:1337/api';
const TOKEN = 'af3accc4748b4a7990b6aa3ddcf0bc3df5a5a572de91f10aecaeb941efb2c3b7a25501508741d23be9641354d81943f6592c9052f15ea18b0a9006e3f4bc0518e9c14b6c8e2094fd7fddced29d991bc1e26ceffcd3600d8afcc556be5ab0edef962a6cde72568d09f2b92f7348946d3da7a7ef2a249e434e562059efaa9c00f6';
const IMAGES_DIR = path.join(process.cwd(), '..', 'frontend', 'assets', 'images');

function runCurl(args) {
  return new Promise((resolve, reject) => {
    const proc = spawn('curl.exe', args, {
      stdio: ['pipe', 'pipe', 'pipe'],
      windowsHide: true
    });
    let stdout = '';
    let stderr = '';
    proc.stdout.on('data', d => stdout += d.toString());
    proc.stderr.on('data', d => stderr += d.toString());
    proc.on('close', code => {
      if (code === 0) resolve(stdout.trim());
      else reject(new Error(stderr || `Exit code ${code}`));
    });
  });
}

async function uploadFile(filePath, folder) {
  const args = [
    '-X', 'POST',
    '-H', `Authorization: Bearer ${TOKEN}`,
    '-F', `files=@"${filePath}"`,
    '-F', `folder=${folder}`,
    `${API_URL}/upload`
  ];
  
  const result = await runCurl(args);
  const data = JSON.parse(result);
  return data[0];
}

async function updateContentType(contentType, documentId, data) {
  const json = JSON.stringify({ data });
  const args = [
    '-X', 'PUT',
    '-H', `Authorization: Bearer ${TOKEN}`,
    '-H', 'Content-Type: application/json',
    '-d', json,
    `${API_URL}/${contentType}/${documentId}`
  ];
  
  const result = await runCurl(args);
  return JSON.parse(result);
}

async function getContentType(contentType, params = '') {
  const args = [
    '-H', `Authorization: Bearer ${TOKEN}`,
    `${API_URL}/${contentType}?${params}`
  ];
  
  const result = await runCurl(args);
  return JSON.parse(result);
}

async function main() {
  console.log('🚀 Starting media upload and association...\n');
  
  const mediaMap = {};
  
  // 1. Upload hero image
  console.log('1. Uploading hero image...');
  mediaMap.hero = await uploadFile(path.join(IMAGES_DIR, 'geroj.webp'), 'hero');
  console.log(`   ✅ geroj.webp -> ID: ${mediaMap.hero.id}`);
  
  // 2. Upload master image
  console.log('2. Uploading master image...');
  mediaMap.master = await uploadFile(path.join(IMAGES_DIR, 'master.webp'), 'master');
  console.log(`   ✅ master.webp -> ID: ${mediaMap.master.id}`);
  
  // 3. Upload service images
  console.log('3. Uploading service images...');
  const serviceImages = [
    'z-brovi.webp', 'z-guby.webp', 'z-veki.webp',
    'z-ispr.webp', 'z-udal.webp', 'z-lami.webp'
  ];
  mediaMap.services = {};
  for (const img of serviceImages) {
    const uploaded = await uploadFile(path.join(IMAGES_DIR, img), 'services');
    mediaMap.services[img] = uploaded;
    console.log(`   ✅ ${img} -> ID: ${uploaded.id}`);
  }
  
  // 4. Upload portfolio images
  console.log('4. Uploading portfolio images...');
  const portfolioImages = [
    'p29-do.webp', 'p29-posle.webp',
    'p21-do.webp', 'p21-posle.webp',
    'p25-do.webp', 'p25-posle.webp',
    'p26-do.webp', 'p26-posle.webp',
    'p28-do.webp', 'p28-posle.webp'
  ];
  mediaMap.portfolio = {};
  for (const img of portfolioImages) {
    const uploaded = await uploadFile(path.join(IMAGES_DIR, img), 'portfolio');
    mediaMap.portfolio[img] = uploaded;
    console.log(`   ✅ ${img} -> ID: ${uploaded.id}`);
  }
  
  // 5. Upload gallery images
  console.log('5. Uploading gallery images...');
  const galleryImages = ['g1.webp', 'g2.webp', 'g3.webp', 'g4.webp', 'g5.webp'];
  mediaMap.gallery = {};
  for (const img of galleryImages) {
    const uploaded = await uploadFile(path.join(IMAGES_DIR, img), 'gallery');
    mediaMap.gallery[img] = uploaded;
    console.log(`   ✅ ${img} -> ID: ${uploaded.id}`);
  }
  
  // 6. Upload OG image
  console.log('6. Uploading OG image...');
  mediaMap.og = await uploadFile(path.join(IMAGES_DIR, 'og.png'), 'seo');
  console.log(`   ✅ og.png -> ID: ${mediaMap.og.id}`);
  
  console.log('\n📎 Associating media with content types...\n');
  
  // 7. Update Homepage
  console.log('7. Updating Homepage...');
  await updateContentType('homepage', 'hpwynaao4v9beiwrp7ytayak', {
    heroImage: mediaMap.hero.id,
    masterImage: mediaMap.master.id,
    seo: { ogImage: mediaMap.og.id }
  });
  console.log('   ✅ Homepage updated');
  
  // 8. Update Site Settings
  console.log('8. Updating Site Settings...');
  await updateContentType('site-setting', 'aksf6fbdg9hb62u3854dpq4u', {
    logo: mediaMap.og.id,
    seo: { ogImage: mediaMap.og.id }
  });
  console.log('   ✅ Site Settings updated');
  
  // 9. Update Services
  console.log('9. Updating Services...');
  const servicesData = await getContentType('services', 'populate=*');
  
  const serviceImageMap = {
    'Брови': 'z-brovi.webp',
    'Губы': 'z-guby.webp',
    'Веки': 'z-veki.webp',
    'Исправить старый татуаж': 'z-ispr.webp',
    'Удаление татуажа': 'z-udal.webp',
    'Ламинирование ресниц': 'z-lami.webp'
  };
  
  for (const service of servicesData.data) {
    const imgName = serviceImageMap[service.name];
    if (imgName && mediaMap.services[imgName]) {
      await updateContentType('services', service.documentId, {
        image: mediaMap.services[imgName].id
      });
      console.log(`   ✅ ${service.name} -> ${imgName}`);
    }
  }
  
  // 10. Update Portfolio Works
  console.log('10. Updating Portfolio Works...');
  const portfolioData = await getContentType('portfolio-works', 'populate=*');
  
  const portfolioImageMap = {
    'Перманент губ': { before: 'p29-do.webp', after: 'p29-posle.webp' },
    'Межресничка и стрелка': { before: 'p21-do.webp', after: 'p21-posle.webp' },
    'Исправление старой стрелки': { before: 'p25-do.webp', after: 'p25-posle.webp' },
    'Перекрытие серых бровей': { before: 'p26-do.webp', after: 'p26-posle.webp' },
    'Коррекция контура бровей': { before: 'p28-do.webp', after: 'p28-posle.webp' }
  };
  
  for (const work of portfolioData.data) {
    const imgMap = portfolioImageMap[work.title];
    if (imgMap) {
      await updateContentType('portfolio-works', work.documentId, {
        beforeImage: mediaMap.portfolio[imgMap.before].id,
        afterImage: mediaMap.portfolio[imgMap.after].id
      });
      console.log(`   ✅ ${work.title} -> before/after`);
    }
  }
  
  // 11. Update Gallery Images
  console.log('11. Updating Gallery Images...');
  const galleryData = await getContentType('gallery-images', 'populate=*');
  
  const galleryAltMap = {
    'Перманент губ, крупный план': 'g1.webp',
    'Межресничка, крупный план': 'g2.webp',
    'Межресничка и ресницы, крупный план': 'g3.webp',
    'Стрелки и межресничка: три работы': 'g4.webp',
    'Ламинирование ресниц': 'g5.webp'
  };
  
  for (const img of galleryData.data) {
    const imgName = galleryAltMap[img.alt];
    if (imgName && mediaMap.gallery[imgName]) {
      await updateContentType('gallery-images', img.documentId, {
        image: mediaMap.gallery[imgName].id
      });
      console.log(`   ✅ ${img.alt} -> ${imgName}`);
    }
  }
  
  console.log('\n🎉 All media uploaded and associated successfully!');
  console.log('\n⚠️  IMPORTANT: Rotate your API tokens after this operation!');
}

main().catch(console.error);