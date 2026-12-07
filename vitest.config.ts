import {defineConfig} from 'vitest/config';import {fileURLToPath} from 'node:url';
export default defineConfig({resolve:{alias:{'@':fileURLToPath(new URL('./src',import.meta.url))}},test:{include:['tests/unit/**/*.test.ts'],coverage:{provider:'v8',include:['src/lib/land.ts','src/lib/contact.ts'],thresholds:{lines:80}}}});
