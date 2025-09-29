const express = require('express');
const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     HealthResponse:
 *       type: object
 *       required:
 *         - status
 *         - timestamp
 *       properties:
 *         status:
 *           type: string
 *           enum: [UP, DOWN]
 *           example: UP
 *           description: Статус сервиса
 *         timestamp:
 *           type: string
 *           format: date-time
 *           example: "2023-10-05T12:00:00Z"
 *           description: Время проверки
 *         version:
 *           type: string
 *           example: "1.0.0"
 *           description: Версия API
 */

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Проверка состояния сервиса
 *     description: Возвращает текущий статус работы сервиса
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Сервис работает нормально
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/HealthResponse'
 */
router.get('/health', (req, res) => {
  const healthResponse = {
    status: 'UP',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    details: {
      database: 'connected',
      memory: 'healthy',
      uptime: process.uptime()
    }
  };
  
  res.status(200).json(healthResponse);
});

module.exports = router;
