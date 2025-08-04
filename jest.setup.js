// Configuración global para Jest
jest.setTimeout(10000); // 10 segundos de timeout

// Mock de console.log para evitar ruido en las pruebas
global.console = {
  ...console,
  log: jest.fn(),
  error: jest.fn(),
  warn: jest.fn(),
  info: jest.fn(),
  debug: jest.fn(),
}; 