# Umoja Community — System Design

## 1. User Stories

1. As a visitor, I want to view all communities so that I can discover groups I may join.
2. As a visitor, I want to search communities by name so that I can find a relevant community quickly.
3. As a visitor, I want to open a community by its ID so that I can read its details.
4. As a member, I want to create a community so that people with shared interests can connect.
5. As a member, I want each community to have a name, description, type, and creation date so that its purpose is clear.
6. As an administrator, I want to review community records so that the platform remains organised.
7. As a member, I want to know when a requested community does not exist so that I can correct the link or ID.

## 2. Roles

The system has two role levels:

| Role | Permissions |
|---|---|
| **Admin** | Manage platform records, review communities, and oversee members, memberships, events, and announcements. |
| **Member** | Browse and search communities, view community details, and create a community. |

Authentication and role guards are planned for a later iteration. The Week 1 endpoints are open for development/testing and do not yet enforce these permissions.

## 3. Entities

The core design contains five entities.

### User
- `id`: unique identifier
- `fullName`: user's full name
- `email`: unique email address
- `passwordHash`: securely hashed password (never store a plain-text password)
- `role`: `admin` or `member`
- `createdAt`: account creation date/time

### Community
- `id`: unique identifier
- `name`: community name
- `description`: short explanation of the community
- `type`: community category/type
- `createdAt`: creation date/time

### Membership
- `id`: unique identifier
- `userId`: ID of the user
- `communityId`: ID of the community
- `joinedAt`: date/time the user joined
- `status`: `pending`, `active`, or `left`

### Event
- `id`: unique identifier
- `communityId`: ID of the community hosting the event
- `title`: event title
- `description`: event details
- `startsAt`: event start date/time
- `location`: event venue or meeting link

### Announcement
- `id`: unique identifier
- `communityId`: ID of the community
- `authorId`: ID of the user who posted it
- `title`: announcement title
- `message`: announcement content
- `createdAt`: publication date/time

## 4. API

All routes use the global `/api` prefix. The Week 1 implementation delivers the three Communities endpoints below; the remaining routes are planned API contracts for later modules.

| Method | Endpoint | Description | Week 1 status |
|---|---|---|---|
| GET | `/api/communities` | List all communities; optional `?search=name` filters by name | Implemented |
| GET | `/api/communities/:id` | Get a community by ID; 404 when missing | Implemented |
| POST | `/api/communities` | Create a community | Implemented |
| GET | `/api/users/:id` | Get user profile | Planned |
| POST | `/api/users` | Register a user | Planned |
| GET | `/api/communities/:id/members` | List community members | Planned |
| POST | `/api/communities/:id/members` | Join a community | Planned |
| GET | `/api/communities/:id/events` | List community events | Planned |
| POST | `/api/communities/:id/events` | Create an event | Planned |
| GET | `/api/communities/:id/announcements` | List announcements | Planned |
| POST | `/api/communities/:id/announcements` | Publish an announcement | Planned |

## Architecture and storage

The application follows NestJS's module/controller/service structure:

- **Module** groups the Communities controller and service.
- **Controller** handles HTTP routes, reads query/route/body values, and returns service results.
- **Service** contains community business logic and currently stores records in a private in-memory array.
- **Model/DTO** describes the Community data shape and validates incoming create requests.

The in-memory array is intentionally temporary. Restarting the server clears all communities. In the next iteration, the service's storage implementation can be changed to MongoDB while keeping the controller and its HTTP contract unchanged.
