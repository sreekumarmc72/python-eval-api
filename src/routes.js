import { Router } from 'express';
import { runPython, runInteractivePython } from './controllers/pythonController.js';

const router = Router();

router.post('/run-python', runPython);
router.post('/run-interactive-python', runInteractivePython);

export default router;
