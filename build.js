const fs = require('fs');
const path = require('path');
const JavaScriptObfuscator = require('javascript-obfuscator');

const rootDir = __dirname;
const srcDir = path.join(rootDir, 'vbmapp-web');
const distDir = path.join(rootDir, 'dist');

console.log('🚀 Iniciando processo de build e ofuscação do TCC...');

// 1. Limpar / criar dist
if (fs.existsSync(distDir)) {
  fs.rmSync(distDir, { recursive: true, force: true });
}
fs.mkdirSync(distDir, { recursive: true });
fs.mkdirSync(path.join(distDir, 'css'), { recursive: true });
fs.mkdirSync(path.join(distDir, 'js'), { recursive: true });

// 2. Copiar CSS
console.log('📦 Copiando estilos CSS...');
fs.copyFileSync(
  path.join(srcDir, 'css', 'styles.css'),
  path.join(distDir, 'css', 'styles.css')
);

// 3. Concatenar arquivos JS na ordem correta
const jsFiles = [
  'vbmappData.js',
  'charts.js',
  'excelExport.js',
  'reportPdf.js',
  'longitudinal.js',
  'app.js',
  'tour.js',
  'sessionTransfer.js'
];

console.log('🔗 Concatenando scripts JS...');
let combinedJs = '';
for (const file of jsFiles) {
  const filePath = path.join(srcDir, 'js', file);
  combinedJs += `\n/* --- ${file} --- */\n` + fs.readFileSync(filePath, 'utf8') + '\n';
}

// Adicionar inicializadores do tour
combinedJs += `
document.addEventListener('DOMContentLoaded', function() {
  var tourBtn = document.getElementById('tourStartBtn');
  if (tourBtn && typeof TourModule !== 'undefined') {
    tourBtn.addEventListener('click', function() { TourModule.start('guide'); });
  }
  var tourTccBtn = document.getElementById('tourTccStartBtn');
  if (tourTccBtn && typeof TourModule !== 'undefined') {
    tourTccBtn.addEventListener('click', function() { TourModule.start('tcc'); });
  }
  if (typeof TourModule !== 'undefined' && TourModule.checkAutoStart) {
    TourModule.checkAutoStart();
  }
});
`;

// 4. Ofuscar o código JS
console.log('🔒 Ofuscando o código JavaScript (proteção anti-cópia e anti-IA)...');
const obfuscationResult = JavaScriptObfuscator.obfuscate(combinedJs, {
  compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.75,
  deadCodeInjection: false,
  debugProtection: false,
  disableConsoleOutput: false,
  identifierNamesGenerator: 'hexadecimal',
  log: false,
  numbersToExpressions: true,
  renameGlobals: false,
  selfDefending: false,
  simplify: true,
  splitStrings: true,
  splitStringsChunkLength: 10,
  stringArray: true,
  stringArrayCallsTransform: true,
  stringArrayEncoding: ['base64'],
  stringArrayIndexShift: true,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  stringArrayWrappersCount: 2,
  stringArrayWrappersType: 'variable',
  stringArrayThreshold: 0.8,
  transformObjectKeys: false,
  unicodeEscapeSequence: false
});

fs.writeFileSync(path.join(distDir, 'js', 'bundle.js'), obfuscationResult.getObfuscatedCode(), 'utf8');
console.log('✅ Arquivo dist/js/bundle.js gerado com sucesso!');

// 5. Gerar o index.html na dist substituindo os scripts individuais pelo bundle
console.log('📄 Processando index.html...');
let html = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');

const scriptTagsRegex = /<script src="js\/vbmappData\.js"><\/script>[\s\S]*?<script>[\s\S]*?<\/script>/i;
const bundleTag = `<script src="js/bundle.js"></script>`;

if (scriptTagsRegex.test(html)) {
  html = html.replace(scriptTagsRegex, bundleTag);
} else {
  const fallbackRegex = /<script src="js\/vbmappData\.js"><\/script>[\s\S]*?<\/body>/i;
  html = html.replace(fallbackRegex, `${bundleTag}\n</body>`);
}

fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
console.log('✅ index.html de produção gerado com sucesso em dist/!');
console.log('✨ Build concluído com sucesso!');
