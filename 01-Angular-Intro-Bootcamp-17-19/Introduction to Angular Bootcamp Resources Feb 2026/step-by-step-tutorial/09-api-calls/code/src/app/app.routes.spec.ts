import { routes } from './app.routes';

describe('routes', () => {
  it('should define the expected routes', () => {
    const paths = routes.map(r => r.path);
    expect(paths).toEqual(['', 'home', 'register', 'login', 'employees']);
    expect(routes[0]).toEqual({ path: '', redirectTo: '/home', pathMatch: 'full' });
  });
});
