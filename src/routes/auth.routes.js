import { Router } from 'express';
import { body } from 'express-validator';
import { register, login } from '../controllers/auth.controller.js';
import { validate } from '../middlewares/validate.js';

const router = Router();

const emailValidator = body('email')
  .isEmail()
  .withMessage('Correo invalido')
  .normalizeEmail();
const passwordValidator = body('password')
  .isLength({ min: 8 })
  .withMessage('La contrasena debe tener al menos 8 caracteres');

router.post(
  '/register',
  validate([
    emailValidator,
    passwordValidator,
    body('name').optional().isLength({ max: 80 }).trim(),
  ]),
  register
);

router.post('/login', validate([emailValidator, passwordValidator]), login);

export default router;
