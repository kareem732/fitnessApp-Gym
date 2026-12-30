import { AuthLayoutComponent } from '../auth-layout/auth-layout.component';
import { authRoutes } from './auth.routes';

describe('authRoutes', () => {
  it('should load AuthLayoutComponent on the empty path', async () => {
    const route = authRoutes.find(r => r.path === '');
    const component = await route?.loadComponent?.();

    expect(component).toBe(AuthLayoutComponent);
  });
});
