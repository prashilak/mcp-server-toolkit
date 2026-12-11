export type LogLevel = "debug" | "info" | "warn" | "error";

const priorities: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

/**
 * Minimal stderr logger. MCP stdio servers must keep stdout reserved
 * for protocol messages, so diagnostics are written to stderr.
 */
export function createLogger(minLevel: LogLevel = "info") {
  const write = (level: LogLevel, message: string, context?: unknown) => {
    if (priorities[level] < priorities[minLevel]) return;
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...(context === undefined ? {} : { context }),
    };
    process.stderr.write(`${JSON.stringify(entry)}\\n`);
  };

  return {
    debug: (message: string, context?: unknown) => write("debug", message, context),
    info: (message: string, context?: unknown) => write("info", message, context),
    warn: (message: string, context?: unknown) => write("warn", message, context),
    error: (message: string, context?: unknown) => write("error", message, context),
  };
}
