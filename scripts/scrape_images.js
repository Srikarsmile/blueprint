const https = require('https');
const fs = require('fs');
const path = require('path');

const urlsToScrape = [
  'https://www.blueprintplaza.com/',
  'https://www.blueprintplaza.com/ventures',
  'https://www.blueprintplaza.com/plaza-hub'
];

function fetchHtml(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function scrape() {
  const images = new Set();
  
  for (const url of urlsToScrape) {
    try {
      const html = await fetchHtml(url);
      
      // Match image URLs in src, data-src, or background-image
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
  console.log(JSON.stringify(imgArray, null, 2));
}

scrape();
