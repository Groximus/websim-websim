export class Editor {
  constructor(containerId, onChange) {
    this.containerId = containerId;
    this.onChangeCallback = onChange;
    this.editor = null;
  }
  
  async init() {
    return new Promise((resolve) => {
      require.config({ 
        paths: { 
          'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs' 
        } 
      });
      
      require(['vs/editor/editor.main'], () => {
        this.editor = monaco.editor.create(document.getElementById(this.containerId), {
          value: '',
          language: 'html',
          theme: 'vs-dark',
          automaticLayout: true,
          minimap: { enabled: false },
          fontSize: 13,
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          wordWrap: 'on',
          wrappingIndent: 'indent',
          tabSize: 2
        });
        
        resolve();
      });
    });
  }
  
  setValue(code) {
    if (this.editor) {
      this.editor.setValue(code);
    }
  }
  
  getValue() {
    return this.editor ? this.editor.getValue() : '';
  }
  
  onChange(callback) {
    if (this.editor) {
      this.editor.onDidChangeModelContent(() => {
        callback(this.getValue());
      });
    }
  }
}