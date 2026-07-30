const fs = require('fs');
const path = require('path');

const filesToUpdate = [
  'app/page.tsx',
  'afriknew/app/page.tsx',
  'app/properties/page.tsx',
  'app/about/page.tsx',
  'app/partners/page.tsx',
  'app/developer/page.tsx',
  'app/countries/page.tsx'
];

const footerContentImport = `import FooterContent from "@/app/FooterContent";\n`;

for (const relPath of filesToUpdate) {
  const filePath = path.join('C:\\Users\\zaigham.ali\\Desktop\\afrik', relPath);
  if (!fs.existsSync(filePath)) continue;

  let content = fs.readFileSync(filePath, 'utf8');

  // Add import if not present
  if (!content.includes('import FooterContent')) {
    // Find the last import statement
    const importRegex = /import .* from ".*";/g;
    let match;
    let lastIndex = 0;
    while ((match = importRegex.exec(content)) !== null) {
      lastIndex = match.index + match[0].length;
    }
    
    if (lastIndex > 0) {
      content = content.slice(0, lastIndex) + '\n' + footerContentImport + content.slice(lastIndex);
    } else {
      content = footerContentImport + content;
    }
  }

  // Replace footer inner content
  // We need to find <footer ...> and </footer>
  // and everything between the first <div ...> after <footer and the closing </footer>
  // Actually, let's just use regex to replace everything inside <footer ...> with <FooterContent />
  // EXCEPT for properties/page.tsx which has background images.
  // Let's check if the footer has `<div className="absolute inset-0">`
  
  const footerRegex = /(<footer[^>]*>)([\s\S]*?)(<\/footer>)/;
  const match = content.match(footerRegex);
  if (match) {
    const footerTag = match[1];
    const footerBody = match[2];
    
    // Extract background layer if present
    let bgLayer = '';
    const bgMatch = footerBody.match(/(<div className="absolute inset-0">[\s\S]*?<\/div>\s*<div className="relative z-10 mx-auto grid)/);
    if (bgMatch) {
      // If it has absolute inset-0, keep it.
      bgLayer = footerBody.substring(0, footerBody.indexOf('<div className="relative z-10'));
    }

    const newFooterContent = `\n${bgLayer}        <FooterContent />\n      `;
    content = content.replace(footerRegex, `$1${newFooterContent}$3`);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${relPath}`);
  }
}
