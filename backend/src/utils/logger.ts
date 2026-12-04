type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const colors: Record<LogLevel, string> = {
  debug: '\x1b[36m',
  info: '\x1b[32m',
  warn: '\x1b[33m',
  error: '\x1b[31m',
};

const reset = '\x1b[0m';

const write = (level: LogLevel, message: string, ...meta: unknown[]): void => {
  const timestamp = new Date().toISOString();
  const prefix = `${colors[level]}[${level.toUpperCase()}]${reset}`;
  // eslint-disable-next-line no-console
  console[level === 'debug' ? 'log' : level](
    `${timestamp} ${prefix} ${message}`,
    ...meta,
  );
};

export const logger = {
  debug: (message: string, ...meta: unknown[]) => write('debug', message, ...meta),
  info: (message: string, ...meta: unknown[]) => write('info', message, ...meta),
  warn: (message: string, ...meta: unknown[]) => write('warn', message, ...meta),
  error: (message: string, ...meta: unknown[]) => write('error', message, ...meta),
};
