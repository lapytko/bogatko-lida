# Bogatko Lida CMS - Strapi 5 Backend

Strapi 5 CMS backend for the beauty studio website. Configured with PostgreSQL (primary) / MySQL (alternative) database, configurable via environment variables.

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17+ / 20.x
- Docker & Docker Compose (recommended)
- PostgreSQL 16+ or MySQL 8.0+

### Using Docker (Recommended)

```bash
# 1. Copy environment file
cp .env.example .env

# 2. Edit .env with your secure passwords
# Generate secrets: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# 3. Start services
docker-compose up -d

# 4. Access admin panel
# http://localhost:1337/admin
```

### Manual Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env with your database credentials and secrets

# 3. Run migrations
npm run db:migrate

# 4. Seed initial data
npm run db:seed

# 5. Start development server
npm run develop
```

## 📁 Project Structure

```
backend/
├── config/                 # Strapi configuration
│   ├── database.ts         # Database config (PostgreSQL/MySQL)
│   ├── server.ts           # Server config
│   ├── middlewares.ts      # Middlewares (CORS, rate limit, etc.)
│   ├── admin.ts            # Admin panel config
│   └── plugins.ts          # Plugin configs (upload, users-permissions, i18n)
├── database/
│   ├── migrations/         # Database migrations
│   └── seeds/
│       └── seed.js         # Initial data seeding
├── scripts/
│   ├── backup-db.js        # Database backup script
│   └── restore-db.js       # Database restore script
├── src/
│   ├── api/                # API content types
│   │   ├── homepage/       # Single type
│   │   ├── site-setting/   # Single type
│   │   ├── service/        # Collection type
│   │   ├── portfolio-work/ # Collection type
│   │   ├── gallery-image/  # Collection type
│   │   ├── review/         # Collection type
│   │   ├── training-course/# Collection type
│   │   └── faq/            # Collection type
│   └── components/
│       └── shared/         # Reusable components
│           ├── seo/
│           ├── contact/
│           ├── coordinates/
│           ├── social-links/
│           ├── hero-button/
│           ├── feature/
│           ├── program-item/
│           └── section-titles/
├── public/uploads/         # Media library files
├── Dockerfile              # Docker image
├── docker-compose.yml      # Multi-container setup
├── .env.example            # Environment template
└── package.json
```

## ⚙️ Configuration

### Database Selection

Set `DATABASE_CLIENT` in `.env`:
- `postgres` (default) - PostgreSQL
- `mysql` - MySQL 8.0+

### Required Environment Variables

```env
# Application
NODE_ENV=development
APP_URL=http://localhost:1337
FRONTEND_URL=http://localhost:3000

# Database
DATABASE_CLIENT=postgres
DATABASE_HOST=postgres
DATABASE_PORT=5432
DATABASE_NAME=bogatko_cms
DATABASE_USER=strapi
DATABASE_PASSWORD=your_secure_password

# Security (generate with: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))")
APP_KEYS=key1,key2,key3,key4
API_TOKEN_SALT=your_salt
ADMIN_JWT_SECRET=your_secret
TRANSFER_TOKEN_SALT=your_salt
JWT_SECRET=your_secret
```

## 📦 Content Types

### Single Types
| Type | API ID | Draft & Publish | Description |
|------|--------|-----------------|-------------|
| Homepage | `homepage` | ✅ | Main page content |
| Site Settings | `site-setting` | ✅ | Global configuration |

### Collection Types
| Type | API ID | Draft & Publish | Sort |
|------|--------|-----------------|------|
| Service | `service` | ✅ | `sortOrder:asc, name:asc` |
| Portfolio Work | `portfolio-work` | ✅ | `sortOrder:asc` |
| Gallery Image | `gallery-image` | ✅ | `sortOrder:asc` |
| Review | `review` | ✅ | `sortOrder:asc, reviewDate:desc` |
| Training Course | `training-course` | ✅ | `sortOrder:asc` |
| FAQ | `faq` | ✅ | `sortOrder:asc` |

### Components (Reusable)
| Component | Repeatable | Used In |
|-----------|------------|---------|
| `shared.seo` | No | Homepage, Site Settings |
| `shared.contact` | No | Site Settings |
| `shared.coordinates` | No | Contact (nested) |
| `shared.social-links` | No | Site Settings |
| `shared.hero-button` | Yes | Homepage |
| `shared.feature` | Yes | Homepage |
| `shared.program-item` | Yes | Training Course |
| `shared.section-titles` | No | Homepage |

## 🔐 Roles & Permissions

| Role | Description | Permissions |
|------|-------------|-------------|
| Super Admin | Full access | All |
| Editor | Content management | CRUD + Publish on all types |
| Author | Draft content only | Create/Update own drafts |

### Public API Permissions (GET only)
- `/api/homepage`
- `/api/site-setting`
- `/api/services`
- `/api/portfolio-works`
- `/api/gallery-images`
- `/api/reviews`
- `/api/training-courses`
- `/api/faqs`

## 🗄️ Database Operations

### Backup
```bash
# Create backup
npm run db:backup

# Or manually
docker exec bogatko-postgres pg_dump -U strapi bogatko_cms > backup.sql
```

### Restore
```bash
# From compressed backup
npm run db:restore -- postgres_bogatko_cms_2026-01-15T10-30-00.sql.gz
```

### Migrations
```bash
# Run migrations
npm run db:migrate
```

## 🖼️ Media Library

### Folder Structure
```
/uploads
  /hero           # Homepage hero images
  /services       # Service images
  /portfolio      # Before/after images
  /gallery        # Gallery images
  /training       # Course images
  /master         # Master profile images
  /logo           # Site logo
  /seo            # OG images
  /misc           # Other
```

### Image Optimization
- Auto-generates: thumbnail (156px), small (500px), medium (750px), large (1000px)
- Max upload: 10MB
- Formats: jpg, jpeg, png, webp, avif

## 🔗 API Endpoints

### Single Types
```
GET /api/homepage?populate=*
GET /api/site-setting?populate=*
```

### Collection Types
```
GET /api/services?filters[isActive][$eq]=true&sort=sortOrder:asc&populate[image]=*
GET /api/portfolio-works?filters[isActive][$eq]=true&populate[beforeImage]=*&populate[afterImage]=*
GET /api/gallery-images?filters[isActive][$eq]=true&populate[image]=*
GET /api/reviews?filters[isActive][$eq]=true&sort=reviewDate:desc
GET /api/training-courses?filters[isActive][$eq]=true&populate[program]=*
GET /api/faqs?filters[isActive][$eq]=true
```

### Response Format (Strapi 5 - Flattened)
```json
{
  "data": {
    "id": 1,
    "name": "Service Name",
    "price": 290,
    "image": { "id": 10, "url": "/uploads/image.jpg" }
  },
  "meta": { "pagination": { "page": 1, "pageSize": 25, "total": 10 } }
}
```

## 🛠️ Development

### Commands
```bash
npm run develop    # Start dev server with auto-reload
npm run start      # Start production server
npm run build      # Build admin panel
npm run db:migrate # Run database migrations
npm run db:seed    # Seed initial data
npm run lint       # Lint code
npm run format     # Format code with Prettier
```

### Admin Panel
- URL: `http://localhost:1337/admin`
- Preview: Configured for `FRONTEND_URL` (default: `http://localhost:3000`)

## 📝 Content Workflow

1. **Create Draft** → Status: Draft
2. **Edit** → Auto-save enabled
3. **Preview** → Click "Preview" button
4. **Publish** → Status: Published, `publishedAt` set
5. **Unpublish** → Back to Draft

## 🐳 Docker Services

| Service | Port | Health Check |
|---------|------|--------------|
| PostgreSQL | 5432 | `pg_isready` |
| MySQL | 3306 | `mysqladmin ping` |
| Strapi | 1337 | HTTP `/admin` |

## 🔒 Security Checklist

- [ ] Strong passwords in `.env`
- [ ] Unique `APP_KEYS`, `JWT_SECRET`, etc.
- [ ] `DATABASE_SSL=true` in production
- [ ] CORS configured for production domain
- [ ] Rate limiting enabled
- [ ] API tokens for server-to-server
- [ ] Regular backups scheduled

## 📚 Documentation References

- [Strapi 5 Documentation](https://docs.strapi.io)
- [Data Model](./docs/STRAPI_DATA_MODEL.md)
- [Components Spec](./docs/STRAPI_COMPONENTS.md)
- [API Reference](./docs/STRAPI_API.md)
- [Admin Panel Spec](./docs/ADMIN_PANEL_SPEC.md)

## 📄 License

MIT