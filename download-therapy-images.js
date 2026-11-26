import https from 'https';
import fs from 'fs';
import path from 'path';

const images = [
  // 1. Hero Card: Calm modern therapy office with cozy armchairs & warm light
  {
    name: 'hero-therapy.jpg',
    url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
  },
  // 2. Aliki Pishev: Compassionate senior female therapist portrait
  {
    name: 'aliki.jpg',
    url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'avatar-aliki.jpg',
    url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
  },
  // 3. Dr. Emily Carter: Friendly couples specialist counselor
  {
    name: 'avatar-emily.jpg',
    url: 'https://images.unsplash.com/photo-1594824813589-3221b209d0aa?auto=format&fit=crop&w=400&q=80',
  },
  // 4. Sarah Lee, LMFT: Mindfulness & Somatics specialist
  {
    name: 'avatar-sarah-lee.jpg',
    url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
  },
  // 5. Sarah Mitchell: User portrait
  {
    name: 'avatar-sarah.jpg',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  },
  // 6. Individual Therapy: Calm counseling setting
  {
    name: 'service-individual.jpg',
    url: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=600&q=80',
  },
  // 7. Couples Therapy: Supportive hands / couple communication
  {
    name: 'service-couples.jpg',
    url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80',
  },
  // 8. Intensives: Deep calm nature retreat
  {
    name: 'service-intensives.jpg',
    url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80',
  },
  // 9. Workshops: Group mindfulness circle
  {
    name: 'service-workshops.jpg',
    url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80',
  },
  // 10. Today's Plan: Morning Meditation / Yoga
  {
    name: 'plan-morning.jpg',
    url: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=400&q=80',
  },
  // 11. Today's Plan: Journaling reflection
  {
    name: 'plan-journal.jpg',
    url: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=400&q=80',
  },
  // 12. Today's Plan: Mindful Water Intake
  {
    name: 'plan-water.jpg',
    url: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=400&q=80',
  },
  // 13. Today's Plan: Evening Somatic Walk
  {
    name: 'plan-evening.jpg',
    url: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=400&q=80',
  },
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to download ${url}: status ${res.statusCode}`));
      }
      const fileStream = fs.createWriteStream(dest);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        resolve(dest);
      });
      fileStream.on('error', reject);
    }).on('error', reject);
  });
}

(async () => {
  const assetsDir = path.resolve('src/assets');
  for (const item of images) {
    const dest = path.join(assetsDir, item.name);
    try {
      await download(item.url, dest);
      const stat = fs.statSync(dest);
      console.log(`Downloaded ${item.name} (${stat.size} bytes)`);
    } catch (err) {
      console.error(`Error downloading ${item.name}:`, err.message);
    }
  }
  console.log('Finished downloading all therapy images.');
})();
