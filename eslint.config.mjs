import next from 'eslint-config-next';

const config = [...next, { ignores: ['.next/**', 'node_modules/**', 'scripts/**', '.claude/**', 'public/**'] }];
export default config;
