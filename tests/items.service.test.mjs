import {jest} from '@jest/globals';
await jest.unstable_mockModule('../src/services/db.js', () => ({
  getAllItems: async () => [{ id: 99, name: 'Mocked Item' }]
}));
const { listItems } = await import('../src/services/items.js');

test('listItems returns mocked data (ESM mock)', async () => {
  const result = await listItems();
  expect(result).toEqual([{ id: 99, name: 'Mocked Item' }]);
});
