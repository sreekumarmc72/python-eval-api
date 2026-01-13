import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import os from 'os';

export function executePythonWithInput(code, inputs = []) {
  return new Promise((resolve, reject) => {
    // Create a temporary file for the Python code
    const tempDir = os.tmpdir();
    const tempFilePath = path.join(tempDir, `code_${Date.now()}.py`);
    
    try {
      fs.writeFileSync(tempFilePath, code);
    } catch (err) {
      return reject(new Error(`Failed to write code to temporary file: ${err.message}`));
    }

    // Try different Python commands in order of preference
    const pythonCommands = process.env.PYTHON_COMMAND ? [process.env.PYTHON_COMMAND] : ['python3', 'python'];
    
    let commandIndex = 0;
    let inputIndex = 0;
    let output = '';
    
    const tryNextCommand = () => {
      if (commandIndex >= pythonCommands.length) {
        // Clean up the temporary file before rejecting
        try {
          fs.unlinkSync(tempFilePath);
        } catch (err) {
          // Ignore cleanup errors
        }
        return reject(new Error('No Python interpreter found. Please install Python or set PYTHON_COMMAND environment variable.'));
      }
      
      const pythonCommand = pythonCommands[commandIndex++];
      const childProcess = spawn(pythonCommand, [tempFilePath]);
      
      childProcess.stdout.setEncoding('utf8');
      childProcess.stderr.setEncoding('utf8');
      let errorOutput = '';

      childProcess.stdout.on('data', (data) => {
        const text = data.toString();
        output += text;
        
        // Check if the program is waiting for input
        // This is a heuristic based on common input prompts
        if (text.includes('input') || text.trim().endsWith(':') || text.trim().endsWith('?')) {
          if (inputIndex < inputs.length) {
            childProcess.stdin.write(inputs[inputIndex] + '\n');
            inputIndex++;
          }
        }
      });
      
      childProcess.stderr.on('data', (data) => {
        errorOutput += data.toString();
      });

      childProcess.on('close', (exitCode) => {
        // Clean up the temporary file
        try {
          fs.unlinkSync(tempFilePath);
        } catch (err) {
          // Ignore cleanup errors
        }
        
        if (exitCode !== 0 && errorOutput) {
          return resolve({ output, error: errorOutput });
        }
        resolve({ output });
      });

      childProcess.on('error', (err) => {
        // Clean up the temporary file
        try {
          fs.unlinkSync(tempFilePath);
        } catch (err) {
          // Ignore cleanup errors
        }
        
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