# LinkBin

A simple link bookmarking application to stash URLs for later with tags.

## Overview

- **Purpose**: Save and organize links with custom tags
- **Stack**: Node.js, Express.js, SQLite
- **Port**: 5000 (bound to 0.0.0.0)

## Project Structure

- `server.js` - Express server with REST API endpoints
- `index.html` - Main frontend HTML
- `style.css` - Styling
- `script.js` - Frontend JavaScript
- `Linkbin.db` - SQLite database file

## API Endpoints

- `GET /links` - Fetch all saved links
- `POST /links` - Add a new link (body: `{url, tag}`)
- `DELETE /links/:id` - Delete a link by ID

## Running

```bash
node server.js
```

## Recent Changes

- 2026-01-15: Configured for Replit environment (port 5000, host 0.0.0.0)
