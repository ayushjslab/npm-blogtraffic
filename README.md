# BlogTraffic Node.js SDK

The official SDK for handling BlogTraffic.io webhooks and events in Node.js applications.

## Installation

```bash
npm install blogtraffic
```

## Webhook Features

- **Built-in Event Listeners:** Easily handle `onPublish`, `onUpdate`, and `onDelete` events.
- **Signature Verification:** Automatically verifies webhooks using your HMAC-SHA256 secret.
- **CORS Support:** Handles preflight requests automatically.
- **TypeScript Support:** Fully typed for a better developer experience.

## Usage: Webhook Handler

### Next.js (App Router)

The SDK handles all the heavy lifting: CORS, Authorization tokens, Timestamp validation, and Signature verification.

```typescript
import { createBlogTrafficHandler } from 'blogtraffic';

const handler = createBlogTrafficHandler({
  secret: process.env.BLOGTRAFFIC_SECRET!,
  apiToken: process.env.API_TOKEN!, // Optional: validates Bearer token automatically
  onPublish: async (blog) => {
    // Add your DB logic here
    console.log('Blog added:', blog.title);
  }
});

export async function POST(req: Request) {
  const body = await req.json();
  const headers = Object.fromEntries(req.headers);
  
  const result = await handler({ body, headers, method: req.method });
  
  return new Response(JSON.stringify({ message: result.message }), {
    status: result.status,
    headers: result.headers 
  });
}

// Handle CORS preflight
export async function OPTIONS(req: Request) {
  const result = await handler({ method: 'OPTIONS' });
  return new Response(null, { status: result.status, headers: result.headers });
}
```

## Usage: Blog Client (Data Fetching)

The `BlogTrafficClient` allows you to fetch your published content directly from the BlogTraffic CDN.

```typescript
import { BlogTrafficClient } from 'blogtraffic';

const client = new BlogTrafficClient('your-node-id-here');

// Fetch all articles with pagination
const { articles, total } = await client.getArticles(1, 10);

// Get a single article with full content
const article = await client.getArticle('hello-world-slug');

// Filter by category
const techArticles = await client.getCategoryArticles('technology');

// Filter by tag
const aiArticles = await client.getTagArticles('artificial-intelligence');
```

### Methods

| Method | Description |
| --- | --- |
| `getArticles(page, limit)` | Returns a paginated list of article summaries. |
| `getArticle(slug)` | Returns full article content including SEO fields. |
| `getCategoryArticles(slug, page, limit)` | Returns articles belonging to a specific category. |
| `getTagArticles(slug, page, limit)` | Returns articles with a specific tag. |

### Express.js

```javascript
const { createBlogTrafficHandler } = require('blogtraffic');

const handler = createBlogTrafficHandler({
  secret: 'your_secret_here',
  onPublish: (blog) => {
    console.log('Published:', blog.title);
  }
});

app.post('/api/webhook', async (req, res) => {
  const result = await handler(req, res);
  res.status(result.status).send(result.message);
});
```

## Security

Ensure you keep your `secret` safe. This secret is used to verify that the webhook requests are legitimately sent from BlogTraffic.io.

## License

MIT
