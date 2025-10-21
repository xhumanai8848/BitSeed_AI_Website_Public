// 创建带尺寸的空白占位图
// 使用方法: node create-placeholder.js

const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

// 确保目标目录存在
const targetDir = path.join(__dirname, '../images/placeholder');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// 创建16:8比例的占位图
function createPlaceholder(name, width = 800, height = 400) {
  // 创建画布
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  
  // 填充背景色
  ctx.fillStyle = '#f0f0f0';
  ctx.fillRect(0, 0, width, height);
  
  // 绘制边框
  ctx.strokeStyle = '#cccccc';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, width - 2, height - 2);
  
  // 绘制对角线
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(width, height);
  ctx.moveTo(width, 0);
  ctx.lineTo(0, height);
  ctx.strokeStyle = '#cccccc';
  ctx.stroke();
  
  // 添加尺寸文本
  ctx.fillStyle = '#666666';
  ctx.font = 'bold 24px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${width} x ${height}`, width / 2, height / 2);
  
  // 添加名称
  ctx.font = '16px Arial';
  ctx.fillText(name, width / 2, height / 2 + 30);
  
  // 保存为PNG
  const buffer = canvas.toBuffer('image/png');
  const filePath = path.join(targetDir, `${name}.png`);
  fs.writeFileSync(filePath, buffer);
  
  console.log(`Created placeholder: ${filePath}`);
  return filePath;
}

// 创建不同尺寸的占位图
const placeholders = [
  { name: 'hero-banner', width: 1200, height: 600 },
  { name: 'feature-image', width: 800, height: 400 },
  { name: 'tech-diagram', width: 800, height: 400 },
  { name: 'app-showcase', width: 800, height: 400 },
  { name: 'voice-engine', width: 800, height: 400 },
  { name: 'nlp-engine', width: 800, height: 400 },
  { name: 'performance', width: 600, height: 300 }
];

// 创建所有占位图
placeholders.forEach(p => createPlaceholder(p.name, p.width, p.height));

console.log('All placeholder images created successfully!');
