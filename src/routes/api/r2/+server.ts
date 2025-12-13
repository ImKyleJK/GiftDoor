import { error, json, type RequestHandler } from '@sveltejs/kit';
import type { R2Bucket } from '@cloudflare/workers-types';

const getBucket = (platform?: App.Platform): R2Bucket => {
	const bucket = platform?.env?.BUCKET;
	if (!bucket) {
		throw error(500, 'Cloudflare R2 binding `BUCKET` is missing');
	}
	return bucket;
};