import express from 'express';
import { getPlans, purchasePlan } from '../controllers/creditController.js';
import { protect } from '../middlewares/auth.js';

const creaditRouter = express.Router();

creaditRouter.get('/plan',getPlans);
creaditRouter.post('/purchase',protect,purchasePlan)

export default creaditRouter;