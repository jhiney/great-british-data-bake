import PocketBase from 'pocketbase';

// Use NEXT_PUBLIC_POCKETBASE_URL if defined, otherwise default to local dev instance
const url = process.env.NEXT_PUBLIC_POCKETBASE_URL || 'http://127.0.0.1:8090';

export const pb = new PocketBase(url);
