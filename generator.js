export class Generator {
  constructor() {
    this.templates = {
      landing: this.getLandingTemplate,
      portfolio: this.getPortfolioTemplate,
      blog: this.getBlogTemplate,
      dashboard: this.getDashboardTemplate,
      game: this.getGameTemplate,
      default: this.getDefaultTemplate
    };
  }
  
  async generate(prompt, model) {
    // Simulate AI processing time
    await this.delay(1500 + Math.random() * 1500);
    
    // Analyze prompt to determine template type
    const templateType = this.analyzePrompt(prompt);
    const template = this.templates[templateType] || this.templates.default;
    
    return template.call(this, prompt, model);
  }
  
  analyzePrompt(prompt) {
    const lower = prompt.toLowerCase();
    
    if (lower.includes('portfolio') || lower.includes('resume')) return 'portfolio';
    if (lower.includes('blog') || lower.includes('article')) return 'blog';
    if (lower.includes('dashboard') || lower.includes('analytics')) return 'dashboard';
    if (lower.includes('game') || lower.includes('play')) return 'game';
    if (lower.includes('landing') || lower.includes('marketing')) return 'landing';
    
    return 'default';
  }
  
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  
  getLandingTemplate(prompt) {
    const title = this.extractTitle(prompt) || 'Amazing Product';
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: 'Noto Sans', sans-serif;
      line-height: 1.6;
    }
    .hero {
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
      color: white;
      text-align: center;
      padding: 20px;
    }
    .hero h1 {
      font-size: 48px;
      margin-bottom: 20px;
      animation: slideUp 0.8s ease-out;
    }
    .hero p {
      font-size: 20px;
      margin-bottom: 30px;
      opacity: 0.95;
      animation: slideUp 1s ease-out;
    }
    .cta-button {
      display: inline-block;
      padding: 15px 40px;
      background: white;
      color: #1e3c72;
      text-decoration: none;
      border-radius: 30px;
      font-weight: 600;
      transition: transform 0.3s;
      animation: slideUp 1.2s ease-out;
    }
    .cta-button:hover {
      transform: translateY(-3px);
    }
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  </style>
</head>
<body>
  <section class="hero">
    <div>
      <h1>${title}</h1>
      <p>Transform your experience with our innovative solution</p>
      <a href="#" class="cta-button">Get Started</a>
    </div>
  </section>
</body>
</html>`;
  }
  
  getPortfolioTemplate(prompt) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Portfolio</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: 'Noto Sans', sans-serif;
      background: #0a0a0a;
      color: #fff;
    }
    header {
      padding: 60px 40px;
      text-align: center;
    }
    header h1 {
      font-size: 56px;
      margin-bottom: 10px;
    }
    header p {
      font-size: 18px;
      opacity: 0.7;
    }
    .projects {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
      padding: 40px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .project {
      background: #1a1a1a;
      padding: 30px;
      border-radius: 8px;
      transition: transform 0.3s;
    }
    .project:hover {
      transform: translateY(-5px);
    }
    .project h3 {
      margin-bottom: 10px;
      color: #fff;
    }
    .project p {
      opacity: 0.7;
      line-height: 1.6;
    }
  </style>
</head>
<body>
  <header>
    <h1>John Doe</h1>
    <p>Creative Developer & Designer</p>
  </header>
  <div class="projects">
    <div class="project">
      <h3>Project Alpha</h3>
      <p>An innovative web application built with modern technologies.</p>
    </div>
    <div class="project">
      <h3>Project Beta</h3>
      <p>Mobile-first design system for e-commerce platforms.</p>
    </div>
    <div class="project">
      <h3>Project Gamma</h3>
      <p>Interactive data visualization dashboard.</p>
    </div>
  </div>
</body>
</html>`;
  }
  
  getBlogTemplate(prompt) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Blog</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: 'Noto Sans', sans-serif;
      background: #fff;
      color: #333;
    }
    header {
      background: #000;
      color: #fff;
      padding: 40px 20px;
      text-align: center;
    }
    .container {
      max-width: 800px;
      margin: 60px auto;
      padding: 0 20px;
    }
    article {
      margin-bottom: 60px;
      padding-bottom: 40px;
      border-bottom: 1px solid #eee;
    }
    article h2 {
      font-size: 32px;
      margin-bottom: 10px;
    }
    article .meta {
      color: #999;
      font-size: 14px;
      margin-bottom: 20px;
    }
    article p {
      line-height: 1.8;
      color: #555;
    }
  </style>
</head>
<body>
  <header>
    <h1>My Blog</h1>
  </header>
  <div class="container">
    <article>
      <h2>Getting Started with Web Development</h2>
      <div class="meta">Posted on January 15, 2024</div>
      <p>Web development is an exciting journey that combines creativity with technical skills. In this article, we'll explore the fundamentals and best practices.</p>
    </article>
    <article>
      <h2>The Future of JavaScript</h2>
      <div class="meta">Posted on January 10, 2024</div>
      <p>JavaScript continues to evolve with new features and frameworks. Let's dive into what's coming next in the ecosystem.</p>
    </article>
  </div>
</body>
</html>`;
  }
  
  getDashboardTemplate(prompt) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dashboard</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: 'Noto Sans', sans-serif;
      background: #f5f5f5;
    }
    .dashboard {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      padding: 40px;
    }
    .card {
      background: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .card h3 {
      font-size: 14px;
      color: #666;
      margin-bottom: 10px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .card .value {
      font-size: 36px;
      font-weight: 600;
      color: #333;
    }
    .card .change {
      font-size: 14px;
      margin-top: 10px;
    }
    .positive { color: #10b981; }
    .negative { color: #ef4444; }
  </style>
</head>
<body>
  <div class="dashboard">
    <div class="card">
      <h3>Total Users</h3>
      <div class="value">12,458</div>
      <div class="change positive">+12% from last month</div>
    </div>
    <div class="card">
      <h3>Revenue</h3>
      <div class="value">$48,392</div>
      <div class="change positive">+8% from last month</div>
    </div>
    <div class="card">
      <h3>Active Sessions</h3>
      <div class="value">2,147</div>
      <div class="change negative">-3% from last hour</div>
    </div>
    <div class="card">
      <h3>Conversion Rate</h3>
      <div class="value">3.24%</div>
      <div class="change positive">+0.5% from last week</div>
    </div>
  </div>
</body>
</html>`;
  }
  
  getGameTemplate(prompt) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Simple Game</title>
  <style>
    body {
      margin: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: #000;
      font-family: 'Space Mono', monospace;
      color: white;
    }
    #game {
      text-align: center;
    }
    canvas {
      border: 2px solid #333;
      display: block;
      margin: 20px auto;
    }
    #score {
      font-size: 24px;
      margin-bottom: 10px;
    }
  </style>
</head>
<body>
  <div id="game">
    <div id="score">Score: 0</div>
    <canvas id="canvas" width="400" height="400"></canvas>
    <p>Click to start</p>
  </div>
  <script>
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('score');
    
    let score = 0;
    let gameActive = false;
    let player = { x: 200, y: 350, width: 40, height: 40, speed: 5 };
    let targets = [];
    
    const keys = {};
    
    document.addEventListener('keydown', e => keys[e.key] = true);
    document.addEventListener('keyup', e => keys[e.key] = false);
    
    canvas.addEventListener('click', () => {
      if (!gameActive) {
        gameActive = true;
        gameLoop();
      }
    });
    
    function spawnTarget() {
      targets.push({
        x: Math.random() * (canvas.width - 30),
        y: -30,
        width: 30,
        height: 30,
        speed: 2 + Math.random() * 2
      });
    }
    
    function update() {
      if (keys['ArrowLeft'] && player.x > 0) player.x -= player.speed;
      if (keys['ArrowRight'] && player.x < canvas.width - player.width) player.x += player.speed;
      
      targets.forEach((target, i) => {
        target.y += target.speed;
        
        if (target.y > canvas.height) {
          targets.splice(i, 1);
        }
        
        if (target.x < player.x + player.width &&
            target.x + target.width > player.x &&
            target.y < player.y + player.height &&
            target.y + target.height > player.y) {
          targets.splice(i, 1);
          score++;
          scoreEl.textContent = 'Score: ' + score;
        }
      });
      
      if (Math.random() < 0.02) spawnTarget();
    }
    
    function draw() {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#0f0';
      ctx.fillRect(player.x, player.y, player.width, player.height);
      
      ctx.fillStyle = '#f00';
      targets.forEach(target => {
        ctx.fillRect(target.x, target.y, target.width, target.height);
      });
    }
    
    function gameLoop() {
      if (!gameActive) return;
      
      update();
      draw();
      requestAnimationFrame(gameLoop);
    }
  </script>
</body>
</html>`;
  }
  
  getDefaultTemplate(prompt) {
    const title = this.extractTitle(prompt) || 'Generated Website';
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    body {
      margin: 0;
      font-family: 'Noto Sans', sans-serif;
      background: #fff;
      color: #333;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 60px 20px;
    }
    h1 {
      font-size: 48px;
      margin-bottom: 20px;
    }
    p {
      font-size: 18px;
      line-height: 1.8;
      color: #555;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>${title}</h1>
    <p>${prompt}</p>
  </div>
</body>
</html>`;
  }
  
  extractTitle(prompt) {
    // Simple title extraction
    const words = prompt.split(' ').slice(0, 4);
    return words.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }
}