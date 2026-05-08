import { createFileRoute } from '@tanstack/react-router';
import { getStore } from '@netlify/blobs';

export const Route = createFileRoute('/api/media/$')({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const key = params._splat; // gets the rest of the path
        if (!key) {
          return new Response('Not found', { status: 404 });
        }

        const store = getStore('party-media');
        
        // Use getWithMetadata to get content type
        const result = await store.getWithMetadata(key, { type: 'blob' });
        
        if (!result || !result.data) {
          return new Response('Not found', { status: 404 });
        }

        const headers = new Headers();
        if (result.metadata?.contentType && typeof result.metadata.contentType === 'string') {
          headers.set('Content-Type', result.metadata.contentType);
        }
        headers.set('Cache-Control', 'public, max-age=31536000, immutable');

        return new Response(result.data, {
          headers,
        });
      },
    },
  },
});
