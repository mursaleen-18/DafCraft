import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

describe('AppController', () => {
  describe('health', () => {
    it('returns an ok status', () => {
      const appController = new AppController(new AppService());
      expect(appController.getHealth()).toEqual({ status: 'ok' });
    });
  });
});
