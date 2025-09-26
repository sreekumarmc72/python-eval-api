import { executePython } from '../utils/pythonRunner.js';

export const runPython = async (req, res) => {
  const { code } = req.body;
  if (!code) return res.status(400).json({ error: 'Code is required' });

  try {
    const result = await executePython(code);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
