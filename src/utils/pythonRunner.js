import { spawn } from 'child_process';

export function executePython(code) {
  return new Promise((resolve, reject) => {
    const pythonCommand = process.env.PYTHON_COMMAND || 'python';
    const childProcess = spawn(pythonCommand, ['-X', 'utf8', '-c', code]);
    childProcess.stdout.setEncoding('utf8');
    childProcess.stderr.setEncoding('utf8');
    let output = '';
    let error = '';

    childProcess.stdout.on('data', data => output += data);
    childProcess.stderr.on('data', data => error += data);

    childProcess.on('close', () => {
      if (error) return resolve({ error });
      resolve({ output });
    });

    childProcess.on('error', err => reject(err));
  });
}
