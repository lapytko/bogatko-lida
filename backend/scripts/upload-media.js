const fs = require('fs');
const path = require('path');
const FormData = require('form-data');
const fetch = require('node-fetch');

const API_URL = 'http://localhost:1337/api';
// Use the new admin token
const TOKEN = '453712e07f45c54f6e333a825f1d029e8dae0a716dd674cc33cbdcece851b37ce5f7e4109eba8c14c00ccc06e28996396e0a516a650bb6021aa093f2db7be6faba00a90f9db1dbd70e20253af68bad7e1c91e0309a59e6d9e8d9ae5f90698514d6e42afe4dff5c5d08aa9b7349ba6873c0bef64bec88142c2bef4f360289aeeb';
const IMAGES_DIR = path.join(__dirname, '..', 'frontend', 'assets', 'images');

async function uploadFile(filePath, folder) {
  const form = new FormData();
  form.append('files', fs.createReadStream(filePath));
  form.append('folder', folder);
  
  const res = await fetch(`${API_URL}/upload`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${TOKEN}`,
      ...form.getHeaders()
    },
    body: form
  });
  
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Upload failed: ${JSON.stringify(data)}`);
  }
  return data[0];
}

async function updateContentType(contentType, documentId, data) {
  const res = await fetch(`${API_URL}/${contentType}/${documentId}`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ data })
  });
  
  const result = await res.json();
  if (!res.ok) {
    throw new Error(`Update failed: ${JSON.stringify(result)}`);
  }
  return result;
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
  const servicesRes = await fetch(`${API_URL}/services?populate=*`, { 
    headers: { 'Authorization': `Bearer ${TOKEN}` } 
  });
  const servicesData = await servicesRes.json();
  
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
  const portfolioRes = await fetch(`${API_URL}/portfolio-works?populate=*`, { 
    headers: { 'Authorization': `Bearer ${TOKEN}` } 
  });
  const portfolioData = await portfolioRes.json();
  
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
  const galleryRes = await fetch(`${API_URL}/gallery-images?populate=*`, { 
    headers: { 'Authorization': `Bearer ${TOKEN}` } 
  });
  const galleryData = await galleryRes.json();
  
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