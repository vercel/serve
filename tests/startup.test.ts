import { expect, test, vi } from 'vitest';
import { checkForUpdates } from '../source/utilities/cli.js';
import { startServer } from '../source/utilities/server.js';

vi.mock('../source/utilities/cli.js', () => ({
  parseArguments: () => ({
    _: [],
    '--listen': [{ port: 3000 }, { port: 3001 }],
    '--no-clipboard': true,
  }),
  checkForUpdates: vi.fn(),
}));
vi.mock('../source/utilities/server.js', () => ({
  startServer: vi.fn().mockResolvedValue({}),
}));
vi.mock('../source/utilities/http.js', () => ({
  registerCloseListener: vi.fn(),
}));

test('starts all endpoints before checking for updates', async () => {
  await import('../source/main.js');

  expect(startServer).toHaveBeenCalledTimes(2);
  expect(checkForUpdates).toHaveBeenCalledOnce();
  expect(vi.mocked(startServer).mock.invocationCallOrder[1]).toBeLessThan(
    vi.mocked(checkForUpdates).mock.invocationCallOrder[0]!,
  );
});
