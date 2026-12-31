# Umoja Community — Week 1

A NestJS starter project containing the Week 1 design document and an in-memory Communities Module.

## Requirements

- Node.js 18 or later
- npm

## Install and run

```bash
cd umoja-community
npm install
npm run start:dev
```

The API uses the global `/api` prefix and runs by default at `http://localhost:3000`.

## Implemented endpoints

| Method | URL | Purpose |
|---|---|---|
| GET | `/api/communities` | List communities |
| GET | `/api/communities?search=school` | Search community names (case-insensitive) |
| GET | `/api/communities/:id` | Get one community; returns 404 if absent |
| POST | `/api/communities` | Create a community; returns 201 |

### Create a community

```bash
curl -X POST http://localhost:3000/api/communities \
  -H "Content-Type: application/json" \
  -d '{"name":"Dagahaley Youth","description":"A youth community in Dagahaley","type":"youth"}'
```

### List and search

```bash
curl http://localhost:3000/api/communities
curl "http://localhost:3000/api/communities?search=youth"
```

### Get by ID

Use the `id` returned by the POST request:

```bash
curl http://localhost:3000/api/communities/PASTE_ID_HERE
```

## Tests

```bash
npm test
npm run test:e2e
```

The unit tests cover creation, listing, case-insensitive filtering, and missing IDs. The e2e tests cover HTTP status codes, search, and 404 handling.

## Storage note

Communities are stored in an array inside `CommunitiesService`. Data is intentionally lost when the server restarts. The controller depends on the service API, so the storage implementation can be replaced by MongoDB in a later week without changing the controller.
