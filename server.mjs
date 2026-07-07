#!/usr/bin/env node
/**
 * fallreach-api · HTTP proxy for fallreach
 * Sovereign AI SDR. Your hardware. Your keys. Your pipeline.
 *
 * Zero-dependency Node HTTP server exposing fallreach functionality over REST.
 */
import { createServer } from 'node:http';

const PORT = process.env.PORT || 4200;

const server = createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'GET' && req.url === '/') {
    res.end(JSON.stringify({ name: 'fallreach-api', version: '1.0.0', endpoints: ['/health', '/'] }));
  } else if (req.method === 'GET' && req.url === '/health') {
    res.end(JSON.stringify({ status: 'ok', tool: 'fallreach' }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'not found' }));
  }
});

server.listen(PORT, () => console.log('fallreach-api listening on', PORT));
