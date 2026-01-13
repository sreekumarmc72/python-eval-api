import { executePython } from '../utils/pythonRunner.js';
import { executePythonWithInput } from '../utils/interactivePythonRunner.js';

export const runPython = async (req, res) => {
  console.log('request received');
  const { code } = req.body;
  if (!code) return res.status(400).json({ error: 'Code is required' });

  console.log('code', code);

  try {
    const result = await executePython(code);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const runInteractivePython = async (req, res) => {
  console.log('interactive python request received');
  const { code, inputs } = req.body;
  
  if (!code) return res.status(400).json({ error: 'Code is required' });
  
  console.log('code', code);
  console.log('inputs', inputs);

  try {
    const result = await executePythonWithInput(code, inputs || []);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
