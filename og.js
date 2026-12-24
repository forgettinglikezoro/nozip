// builds og.png (the link preview image) from logo.svg during the Netlify build
const fs = require('fs');
const { Resvg } = require('@resvg/resvg-js');
const logo = fs.readFileSync('logo.svg', 'utf8')
  .replace(/<svg [^>]*>/, '<svg y="162" width="1200" height="300" viewBox="0 0 1200 300">')
  .replace(/<rect [^>]*\/>|<ellipse [^>]*\/>|<text [\s\S]*?<\/text>/g, '');
const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">'
  + '<radialGradient id="b"><stop offset="0" stop-color="#ff6a0d" stop-opacity=".6"/><stop offset="1" stop-color="#ff6a0d" stop-opacity="0"/></radialGradient>'
  + '<rect width="1200" height="630" fill="#000"/><ellipse cx="600" cy="660" rx="640" ry="330" fill="url(#b)"/>'
  + logo + '</svg>';
fs.writeFileSync('og.png', new Resvg(svg).render().asPng());
