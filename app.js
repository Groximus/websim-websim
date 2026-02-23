import { Generator } from './generator.js';
import { Editor } from './editor.js';

class WebSimApp {
  constructor() {
    this.generator = new Generator();
    this.editor = null;
    this.currentCode = '';
    
    this.elements = {
      modelSelect: document.getElementById('model-select'),
      promptInput: document.getElementById('prompt-input'),
      generateBtn: document.getElementById('generate-btn'),
      updatePreviewBtn: document.getElementById('update-preview-btn'),
      newTabBtn: document.getElementById('new-tab-btn'),
      previewFrame: document.getElementById('preview-frame')
    };
    
    this.init();
  }
  
  async init() {
    // Initialize Monaco Editor
    this.editor = new Editor('editor', (code) => {
      this.currentCode = code;
    });
    
    await this.editor.init();
    
    // Set default code
    const defaultCode = this.getDefaultCode();
    this.editor.setValue(defaultCode);
    this.currentCode = defaultCode;
    this.updatePreview();
    
    // Event listeners
    this.elements.generateBtn.addEventListener('click', () => this.generate());
    this.elements.updatePreviewBtn.addEventListener('click', () => this.updatePreview());
    this.elements.newTabBtn.addEventListener('click', () => this.openInNewTab());
    
    // Auto-update preview on code change (debounced)
    let updateTimeout;
    this.editor.onChange((code) => {
      clearTimeout(updateTimeout);
      updateTimeout = setTimeout(() => {
        this.currentCode = code;
        this.updatePreview();
      }, 500);
    });
  }
  
  async generate() {
    const prompt = this.elements.promptInput.value.trim();
    
    if (!prompt) {
      alert('Please enter a prompt');
      return;
    }
    
    const model = this.elements.modelSelect.value;
    
    // Show loading state
    this.elements.generateBtn.classList.add('loading');
    this.elements.generateBtn.disabled = true;
    
    try {
      // Simulate generation delay
      const code = await this.generator.generate(prompt, model);
      
      this.editor.setValue(code);
      this.currentCode = code;
      this.updatePreview();
    } catch (error) {
      console.error('Generation failed:', error);
      alert('Failed to generate website. Please try again.');
    } finally {
      this.elements.generateBtn.classList.remove('loading');
      this.elements.generateBtn.disabled = false;
    }
  }
  
  updatePreview() {
    const frame = this.elements.previewFrame;
    const doc = frame.contentDocument || frame.contentWindow.document;
    
    doc.open();
    doc.write(this.currentCode);
    doc.close();
  }
  
  openInNewTab() {
    const newWindow = window.open('', '_blank');
    newWindow.document.write(this.currentCode);
    newWindow.document.close();
  }
  
  getDefaultCode() {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to WebSim</title>
  <style>
    body {
      margin: 0;
      font-family: 'Noto Sans', sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .container {
      text-align: center;
      color: white;
      padding: 40px;
    }
    h1 {
      font-size: 48px;
      margin-bottom: 20px;
      animation: fadeIn 1s ease-out;
    }
    p {
      font-size: 20px;
      opacity: 0.9;
      animation: fadeIn 1.5s ease-out;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Welcome to WebSim</h1>
    <p>Enter a prompt to generate your website</p>
  </div>
</body>
</html>`;
  }
}

// Initialize app
new WebSimApp();