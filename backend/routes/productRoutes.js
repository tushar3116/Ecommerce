import express from 'express'
import { pro } from '../controller/productController.js';

const router = express.Router();

router.get('/pro',pro)

export default router;