interface LogContext {
  [key: string]: unknown;
}

class Logger {
  private isDevelopment = process.env.NODE_ENV === "development";

  info(message: string, context?: LogContext): void {
    if (this.isDevelopment) {
      console.log(`[INFO] ${message}`, context ?? "");
    }
  }

  warn(message: string, context?: LogContext): void {
    if (this.isDevelopment) {
      console.warn(`[WARN] ${message}`, context ?? "");
    }
  }

  error(message: string, error?: Error | unknown, context?: LogContext): void {
    if (this.isDevelopment) {
      console.error(`[ERROR] ${message}`, error ?? "", context ?? "");
    }
  }

  debug(message: string, context?: LogContext): void {
    if (this.isDevelopment) {
      console.debug(`[DEBUG] ${message}`, context ?? "");
    }
  }

  httpError(status: number, method?: string, url?: string): void {
    const message = `HTTP ${status}: ${method?.toUpperCase() ?? "UNKNOWN"} ${url ?? "unknown URL"}`;
    this.error(message, undefined, { status, method, url });
  }
}

export const logger = new Logger();
