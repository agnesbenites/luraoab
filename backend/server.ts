import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import authRoutes from './src/routes/auth';
import perfilRoutes from './src/routes/perfil';
import assinaturaRoutes from './src/routes/assinatura';

const app = express();

app.use(cors({
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-Requested-With',
    'bypass-tunnel-reminder',
    'X-Tunnel-Skip-Anti-Phishing-Page'
  ],
  credentials: true
}));

app.use(express.json());

app.use((req, res, next) => {
  res.setHeader('bypass-tunnel-reminder', 'true');
  next();
});

app.use('/auth', authRoutes);
app.use('/perfil', perfilRoutes);
app.use('/assinatura', assinaturaRoutes);

const PORT = Number(process.env.PORT) || 3333;

app.listen(PORT, () => {
  console.log(`Lura backend rodando na porta ${PORT}`);
});