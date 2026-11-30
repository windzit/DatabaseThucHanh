import connectSqlite3 from 'connect-sqlite3';
import cors from 'cors';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import session from 'express-session';
import helmet from 'helmet';
import { getDb, getDbDir } from './db/connection';
import { seedDatabase } from './db/seed';
import { errorHandler } from './middleware/error.middleware';
import { authRouter } from './routes/auth.routes';
import { bankingRouter } from './routes/banking.routes';
import { labRouter } from './routes/lab.routes';

dotenv.config();

const PORT = Number(process.env.PORT ?? 4000);
const CORS_ORIGIN = process.env.CORS_ORIGIN ?? 'http://localhost:5173';
const SESSION_SECRET =
  process.env.SESSION_SECRET ?? 'novatrust-local-dev-session-secret-2026';
let databaseInitialized = false;

function bootstrapDatabase(): void {
  if (databaseInitialized) {
    return;
  }

  getDb();
  seedDatabase();
  databaseInitialized = true;
}

function createApp(): express.Express {
  const app = express();
  const dbDir = getDbDir();

  const SQLiteStore = connectSqlite3(session);

  app.use((_req, _res, next) => {
    bootstrapDatabase();
    next();
  });
  app.use(helmet());
  app.use(
    cors({
      origin: CORS_ORIGIN.split(',').map((origin) => origin.trim()),
      credentials: true,
    })
  );
  app.use(express.json({ limit: '1mb' }));

  app.use(
    session({
      name: 'novatrust.sid',
      secret: SESSION_SECRET,
      resave: false,
      saveUninitialized: false,
      store: new SQLiteStore({
        db: 'sessions.db',
        dir: dbDir,
      }),
      cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: false,
        maxAge: 7 * 24 * 60 * 60 * 1000,
      },
    })
  );

  app.get('/api/health', (_req: Request, res: Response) => {
    const db = getDb();
    const row = db
      .prepare<[], { ok: number }>('SELECT 1 AS ok')
      .get();
    res.json({
      success: true,
      data: {
        status: 'ok',
        service: 'novatrust-backend',
        database: row?.ok === 1 ? 'connected' : 'unavailable',
        timestamp: new Date().toISOString(),
      },
    });
  });

  app.use('/api/auth', authRouter);
  app.use('/api/banking', bankingRouter);
  app.use('/api/lab', labRouter);

  app.use((_req: Request, res: Response) => {
    res.status(404).json({
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: 'Endpoint không tồn tại.',
      },
    });
  });

  app.use(errorHandler);

  return app;
}

const app = createApp();

if (require.main === module) {
  bootstrapDatabase();
  app.listen(PORT, () => {
    console.log(`[NovaTrust Backend] Ready at http://localhost:${PORT}`);
  });
}

export = app;
