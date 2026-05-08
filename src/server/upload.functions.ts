import { createServerFn } from '@tanstack/react-start';
import { getStore } from '@netlify/blobs';

export const uploadMedia = createServerFn({ method: 'POST' })
  .inputValidator((formData: FormData) => formData)
  .handler(async ({ data: formData }) => {
    const file = formData.get('file') as File | null;
    if (!file) throw new Error('No file provided');

    // Create a unique key
    const key = `media/${Date.now()}-${file.name}`;
    const buffer = await file.arrayBuffer();

    const store = getStore('party-media');
    
    // We can store with metadata but we just need it available.
    // Instead of serving directly from blobs, we can use a server function or API route to serve the blob.
    await store.set(key, buffer, {
      metadata: {
        contentType: file.type
      }
    });

    return { key, type: file.type.startsWith('video/') ? 'video' : 'image' };
  });
