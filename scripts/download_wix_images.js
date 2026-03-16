const fs = require('fs');
const path = require('path');
const { Readable } = require('stream');
const { finished } = require('stream/promises');

const urlsToScrape = [
  'https://www.blueprintplaza.com/',
  'https://www.blueprintplaza.com/ventures',
  'https://www.blueprintplaza.com/partnerships',
  'https://www.blueprintplaza.com/safeguarding-and-policies',
  'https://www.blueprintplaza.com/book-online',
  'https://www.blueprintplaza.com/testimonials',
  'https://www.blueprintplaza.com/ballers-club',
  'https://www.blueprintplaza.com/plaza-audio',
  'https://www.blueprintplaza.com/plaza-hub',
  'https://www.blueprintplaza.com/plaza-lab'
];

async function downloadImage(url, dest) {
  if (fs.existsSync(dest)) return; // skip if exists
  console.log(`Downloading ${url} to ${dest}`);
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`unexpected response ${res.statusText}`);
    const fileStream = fs.createWriteStream(dest, { flags: 'wx' });
    await finished(Readable.fromWeb(res.body).pipe(fileStream));
  } catch (err) {
    console.error(`Error downloading ${url}:`, err);
    if (fs.existsSync(dest)) fs.unlinkSync(dest);
  }
}

async function scrape() {
  const images = new Set();
  
  for (const url of urlsToScrape) {
    try {
      console.log(`Fetching ${url}...`);
      const response = await fetch(url);
      const html = await response.text();
      
      const regex = /https:\/\/static\.wixstatic\.com\/media\/[a-zA-Z0-9_\-~]+\.(png|jpg|jpeg|webp)/g;
      
      let match;
      while ((match = regex.exec(html)) !== null) {
        images.add(match[0]);
      }
    } catch (e) {
      console.error(`Failed to fetch ${url}`, e);
    }
  }
  
  const imgArray = Array.from(images);
  console.log(`Found ${imgArray.length} unique images.`);
  
  const outDir = path.join(__dirname, '..', 'public', 'images', 'wix');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
  
  for (let i = 0; i < imgArray.length; i++) {
    let imgUrl = imgArray[i];
    const filename = imgUrl.split('/').pop();
    const dest = path.join(outDir, `${i}_${filename}`);
    await downloadImage(imgUrl, dest);
  }
  console.log('Download complete!');
}

scrape();
