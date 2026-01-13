import { spawn } from 'child_process';

export function executePython(code) {
  return new Promise((resolve, reject) => {
    // Try different Python commands in order of preference
    const pythonCommands = process.env.PYTHON_COMMAND ? [process.env.PYTHON_COMMAND] : ['python3', 'python'];
    
    let commandIndex = 0;
    
    const tryNextCommand = () => {
      if (commandIndex >= pythonCommands.length) {
        return reject(new Error('No Python interpreter found. Please install Python or set PYTHON_COMMAND environment variable.'));
      }
      
      const pythonCommand = pythonCommands[commandIndex++];
      const childProcess = spawn(pythonCommand, ['-X', 'utf8', '-c', code]);
      
      childProcess.stdout.setEncoding('utf8');
      childProcess.stderr.setEncoding('utf8');
      let output = '';
      let error = '';

      childProcess.stdout.on('data', data => output += data);
      childProcess.stderr.on('data', data => error += data);

      childProcess.on('close', (exitCode) => {
        if (error) return resolve({ error });
        resolve({ output });
      });

      childProcess.on('error', (err) => {
        if (err.code === 'ENOENT' && commandIndex < pythonCommands.length) {
          // Try next Python command
          tryNextCommand();
        } else {
          reject(err);
        }
      });
    };
    
    tryNextCommand();
  });
}
