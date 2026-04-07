import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const contentDir = path.join(__dirname, '../content');

// Helper to recursively get all markdown files
function getMarkdownFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getMarkdownFiles(filePath, fileList);
    } else if (filePath.endsWith('.md')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

// Extract YAML frontmatter
function extractFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  
  const yamlStr = match[1];
  const frontmatter = {};
  yamlStr.split(/\r?\n/).forEach(line => {
    const [key, ...values] = line.split(':');
    if (key && values.length > 0) {
      frontmatter[key.trim()] = values.join(':').trim();
    }
  });
  return frontmatter;
}

// Extract wikilinks like [[Link]] or [[Link|Alias]]
function extractWikilinks(content) {
  const links = [];
  const regex = /\[\[(.*?)\]\]/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const linkContent = match[1];
    const linkTarget = linkContent.split('|')[0].trim();
    links.push(linkTarget);
  }
  return links;
}

const allFiles = getMarkdownFiles(contentDir);
const validBasenames = new Set(allFiles.map(f => path.basename(f, '.md')));

let hasErrors = false;

console.log(`Checking ${allFiles.length} Markdown files...`);

for (const file of allFiles) {
  const relativePath = path.relative(contentDir, file);
  const content = fs.readFileSync(file, 'utf-8');
  
  // 1. Check Frontmatter
  const frontmatter = extractFrontmatter(content);
  if (!frontmatter) {
    console.error(`❌ [Missing YAML] ${relativePath}: No frontmatter found.`);
    hasErrors = true;
  } else {
    // We enforce 'title' or some other fields
    if (!frontmatter.title) {
      console.warn(`⚠️ [Warning] ${relativePath}: Missing 'title' in frontmatter.`);
    }
    // As per requirement: status and related_agents could be enforced.
    // We will just warn if they are missing for now.
    if (!frontmatter.status) {
      console.warn(`⚠️ [Warning] ${relativePath}: Missing 'status' in frontmatter.`);
    }
  }

  // 2. Check Broken Links
  const links = extractWikilinks(content);
  for (const link of links) {
    if (link.startsWith('#')) continue; // ignore internal anchors
    if (!validBasenames.has(link) && !link.includes('/')) {
      console.error(`❌ [Broken Link] ${relativePath}: Links to non-existent '[[${link}]]'`);
      hasErrors = true;
    }
  }
}

if (hasErrors) {
  console.error('\nValidation failed with errors. Please fix them before building.');
  process.exit(1);
} else {
  console.log('\n✅ All checks passed successfully!');
}
