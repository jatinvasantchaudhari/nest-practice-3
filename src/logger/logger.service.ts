import { Injectable } from '@nestjs/common';

@Injectable()
export class LoggerService {
  log(message: any, context?: string) {
    const formattedMessage = typeof message === 'object' ? JSON.stringify(message) : message;
    const timestamp = new Date().toISOString();
    const ctx = context ? ` [${context}]` : '';
    console.log(`[LOG] ${timestamp}${ctx} - ${formattedMessage}`);
  }

  error(message: any, trace?: string, context?: string) {
    const formattedMessage = typeof message === 'object' ? JSON.stringify(message) : message;
    const timestamp = new Date().toISOString();
    const ctx = context ? ` [${context}]` : '';
    console.error(`[ERROR] ${timestamp}${ctx} - ${formattedMessage}`, trace ?? '');
  }

  warn(message: any, context?: string) {
    const formattedMessage = typeof message === 'object' ? JSON.stringify(message) : message;
    const timestamp = new Date().toISOString();
    const ctx = context ? ` [${context}]` : '';
    console.warn(`[WARN] ${timestamp}${ctx} - ${formattedMessage}`);
  }

  debug(message: any, context?: string) {
    const formattedMessage = typeof message === 'object' ? JSON.stringify(message) : message;
    const timestamp = new Date().toISOString();
    const ctx = context ? ` [${context}]` : '';
    console.debug(`[DEBUG] ${timestamp}${ctx} - ${formattedMessage}`);
  }

  verbose(message: any, context?: string) {
    const formattedMessage = typeof message === 'object' ? JSON.stringify(message) : message;
    const timestamp = new Date().toISOString();
    const ctx = context ? ` [${context}]` : '';
    console.log(`[VERBOSE] ${timestamp}${ctx} - ${formattedMessage}`);
  }
}
