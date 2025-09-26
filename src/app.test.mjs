import request from 'supertest';
import express from 'express';
import routes from './routes.js';

describe('Python Eval API', () => {
  const app = express();
  app.use(express.json());
  app.use('/api', routes);

  it('should execute valid Python code', async () => {
    const res = await request(app)
      .post('/api/run-python')
      .send({ code: "print('Hello, world!')" });
    expect(res.body.output.trim()).toBe('Hello, world!');
    expect(res.body.error).toBeUndefined();
  });

  it('should return syntax error for invalid Python code', async () => {
    const res = await request(app)
      .post('/api/run-python')
      .send({ code: "print('Hello, world!'" });
    expect(res.body.error).toMatch(/SyntaxError/);
  });

  it('should return runtime error for code with exception', async () => {
    const res = await request(app)
      .post('/api/run-python')
      .send({ code: "print(1/0)" });
    expect(res.body.error).toMatch(/ZeroDivisionError/);
  });

  it('should handle empty code', async () => {
    const res = await request(app)
      .post('/api/run-python')
      .send({ code: '' });
    // Accept either empty output or error, depending on implementation
    expect(res.body.output === '' || res.body.error).toBeTruthy();
  });

  it('should handle missing code property', async () => {
    const res = await request(app)
      .post('/api/run-python')
      .send({});
    expect(res.body.error).toBe('Code is required');
  });

  it('should execute code with unicode output', async () => {
    const res = await request(app)
      .post('/api/run-python')
      .send({ code: "print('你好，世界！')" });
    expect(res.body.output.trim()).toBe('你好，世界！');
  });
});
