import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';

// model-viewer loads the classic decoder script by URL. Serve it from this build.
export async function GET() {
  const require = createRequire(import.meta.url);
  return new Response(await readFile(require.resolve('meshoptimizer/decoder.cjs')), {
    headers: { 'Content-Type': 'text/javascript' },
  });
}
