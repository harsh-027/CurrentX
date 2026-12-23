# CurrentX

CurrentX is a server-rendered news reader with category feeds, search, article details, authenticated bookmarks, reading history, and theme support.

## News provider

CurrentX uses the official GNews API from server-side code only. Set the server environment variable:

```text
GNEWS_API_KEY=your_gnews_api_key
```

The client never receives the API key. The news service uses:

- `https://gnews.io/api/v4/top-headlines` for country/category feeds.
- `https://gnews.io/api/v4/search` for keyword search and pagination.

Requests are cached in-process for five minutes, deduplicated, normalized to the existing CurrentX article shape, persisted to the existing `articles` table, and served from saved articles when GNews is temporarily unavailable. Bookmarks and reading history are stored in browser local storage; no account or sign-in is required.

CurrentX does not scrape publishers.
