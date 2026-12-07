import {defineConfig} from 'vitest/config';
export default defineConfig({test:{include:['tests/unit/**/*.test.ts'],coverage:{provider:'v8',include:['src/lib/land.ts','src/lib/contact.ts'],thresholds:{lines:80}}}});
