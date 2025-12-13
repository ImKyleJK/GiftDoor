import type { D1Database, ExecutionContext, R2Bucket } from '@cloudflare/workers-types';

declare global {
	namespace App {
		interface Platform {
			env: {
				DB: D1Database;
				BUCKET: R2Bucket;
			};
			/**
			 * Cloudflare Workers execution context — used to keep
			 * background tasks alive after returning a response.
			 */
			context: ExecutionContext;
		}
	}
}

export {};
