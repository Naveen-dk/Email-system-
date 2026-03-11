import Fastify from 'fastify';
import cors from '@fastify/cors';
import { Pool } from 'pg';

const fastify = Fastify({
  logger: true
});

// Configure CORS
await fastify.register(cors, { 
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
});

// PostgreSQL connection
// In a real project you'd use environment variables: process.env.DATABASE_URL
// const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Mock data generator (simulate 500 threaded conversations)
const MOCK_DATA = Array.from({ length: 50 }).map((_, i) => ({
    id: `email-${i}`,
    subject: `High-Performance Email Architecture Discussion ${i}`,
    sender_name: `Engineer ${i}`,
    sender_email: `engineer${i}@antigravity.corp`,
    snippet: 'Hey, I wanted to discuss the new Fastify implementation and how it enables high throughput...',
    body_text: 'Hey, I wanted to discuss the new Fastify implementation...',
    body_html: '<p>Hey, I wanted to discuss the new <strong>Fastify</strong> implementation. Let\'s scale this to 10M active connections.</p>',
    received_at: new Date(Date.now() - i * 1000 * 60 * 60).toISOString(),
    is_read: i > 5,
    is_archived: false,
    folder: i % 10 === 0 ? 'starred' : 'inbox'
}));

let emails = [...MOCK_DATA];

// Routes
fastify.get('/api/emails', async (request, reply) => {
    const { folder = 'inbox' } = request.query;
    
    // Simulate real PG latency (approx 20ms)
    await new Promise(resolve => setTimeout(resolve, 20));

    if (folder === 'archived') {
        return emails.filter(e => e.is_archived);
    }
    
    return emails.filter(e => !e.is_archived && (folder === 'inbox' ? true : e.folder === folder));
});

fastify.post('/api/emails/:id/archive', async (request, reply) => {
    const { id } = request.params;
    emails = emails.map(e => e.id === id ? { ...e, is_archived: true } : e);
    return { success: true, message: `Thread ${id} archived.` };
});

fastify.post('/api/emails/:id/delete', async (request, reply) => {
    const { id } = request.params;
    emails = emails.filter(e => e.id !== id);
    return { success: true, message: `Thread ${id} deleted.` };
});

fastify.post('/api/emails/:id/mark_read', async (request, reply) => {
    const { id } = request.params;
    emails = emails.map(e => e.id === id ? { ...e, is_read: true } : e);
    return { success: true, message: `Thread ${id} marked as read.` };
});

// Run the server!
try {
  await fastify.listen({ port: 3002, host: '0.0.0.0' });
  console.log(`\n🚀 Server is running on http://localhost:3002`);
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}
