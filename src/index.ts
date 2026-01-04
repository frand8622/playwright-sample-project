// Hello World TypeScript 项目
class HelloWorld {
  private name: string;
  
  constructor(name: string = "World") {
    this.name = name;
  }
  
  greet(): string {
    return `Hello, ${this.name}!`;
  }
  
  greetWithTime(): string {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    return `${this.greet()} The time is ${timeString}`;
  }
}

// 主程序
function main() {
  console.log("=== TypeScript Playwright CI/CD Demo ===");
  
  const hello = new HelloWorld("Jenkins");
  console.log(hello.greet());
  console.log(hello.greetWithTime());
  
  // 简单的HTTP服务器（可选）
  const express = require('express');
  const app = express();
  const port = 3000;
  
  app.get('/', (req: any, res: any) => {
    res.json({
      message: hello.greet(),
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development'
    });
  });
  
  app.get('/health', (req: any, res: any) => {
    res.json({ status: 'healthy' });
  });
  
  if (process.env.START_SERVER === 'true') {
    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  }
}

if (require.main === module) {
  main();
}

export { HelloWorld };