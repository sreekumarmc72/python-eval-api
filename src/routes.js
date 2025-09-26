import { Router } from 'express';
import { runPython } from './controllers/pythonController.js';

const router = Router();

router.post('/run-python', runPython);

export default router;
