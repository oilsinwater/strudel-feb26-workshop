# STRUDEL Search Data Repositories

A sophisticated full-stack web application template designed for searching and discovering scientific data repositories. This app implements a progressive disclosure approach to handle the complexity of scientific dataset search while maintaining usability for researchers and data scientists.

## 🎯 Project Overview

The STRUDEL Search Data Repositories application addresses the challenge of discovering relevant scientific datasets across multiple repositories. It follows a thoughtful UX approach with five key interaction states:

1. **Entry** - Simple search interface for initial queries
2. **Refine** - Advanced filtering and AI-assisted query refinement
3. **Results** - Rich dataset previews with AI-generated summaries
4. **Compare** - Side-by-side dataset comparison capabilities
5. **Export** - Multiple export formats for research citations

The application emphasizes trust indicators, AI confidence signaling, and accessibility from the ground up.

## 🚀 Quick Start

### Prerequisites
- [Docker](https://www.docker.com/get-started/)
- [Node.js](https://nodejs.org/en/download/) (v18.18+ or v20+)
- [uv](https://docs.astral.sh/uv/) (for Python backend)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/strudel-science/strudel-kit.git
cd strudel-kit/templates/search-data-repositories
```

2. Copy the environment configuration:
```bash
cp .env.example .env
```

3. Install dependencies:
```bash
npm run install:all
```

### Running the Application

#### Using Docker (Recommended)
```bash
# Start the entire stack
npm run dev

# Or using docker compose directly
docker compose up -d
```

The application will be available at:
- Frontend UI: [http://localhost:5174](http://localhost:5174)
- Backend API: [http://localhost:8000/docs](http://localhost:8000/docs)

#### Local Development
For separate frontend and backend development:

Backend:
```bash
cd backend
uv sync
uv run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Frontend:
```bash
cd frontend
npm run dev
```

## 🏗️ Architecture

### Technology Stack

**Backend**
- [**Python**](https://www.python.org/) - Programming language popular for scientific and data analysis
- [**FastAPI**](https://fastapi.tiangolo.com/) - Modern, fast web framework for building APIs with Python
- [**SQLAlchemy**](https://www.sqlalchemy.org/) - SQL toolkit and Object Relational Mapping library
- [**PostgreSQL**](https://www.postgresql.org/) - Advanced open-source database
- [**Alembic**](https://alembic.sqlalchemy.org/en/latest/) - Database migration tool
- [**uv**](https://docs.astral.sh/uv/) - Python package and project manager

**Frontend**
- [**TypeScript**](https://www.typescriptlang.org/) - Typed superset of JavaScript
- [**React**](https://react.dev/) - Component-based JavaScript library for building UIs
- [**Vite**](https://vite.dev/) - Fast frontend build tool
- [**Material UI**](https://mui.com/material-ui/getting-started/) - React component library based on Google's Material Design
- [**TanStack Router**](https://tanstack.com/router/latest) - Type-safe router with built-in data fetching
- [**TanStack Query**](https://tanstack.com/query/latest) - Server state management
- [**Plotly.js**](https://plotly.com/javascript/) - Interactive charting library for data visualization

### Project Structure
```
search-data-repositories/
├── backend/                 # Python/FastAPI backend
│   ├── app/                # Application source code
│   │   ├── api.py          # API endpoint definitions
│   │   ├── crud.py         # Database operations
│   │   ├── database.py     # Database connection and session management
│   │   ├── models.py       # SQLAlchemy models
│   │   ├── schemas.py      # Pydantic schemas for request/response validation
│   │   └── main.py         # Application entry point
│   ├── migrations/         # Alembic migration files
│   └── pyproject.toml      # Python dependencies
├── frontend/               # React/Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── types/          # TypeScript type definitions
│   │   └── utils/          # Utility functions
│   ├── package.json        # Node.js dependencies
│   └── vite.config.ts      # Vite configuration
├── docker-compose.yml      # Docker orchestration
└── .env.example           # Environment variable template
```

## 🔧 Development Scripts

The project includes comprehensive npm scripts for various development tasks:

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the entire stack with Docker |
| `npm run dev:detach` | Start the stack in detached mode |
| `npm run dev:build` | Build all Docker services |
| `npm run dev:down` | Stop the Docker stack |
| `npm run backend:dev` | Start backend locally |
| `npm run frontend:dev` | Start frontend locally |
| `npm run test` | Run tests for both frontend and backend |
| `npm run test:frontend` | Run frontend tests |
| `npm run test:backend` | Run backend tests |
| `npm run lint` | Lint both frontend and backend code |
| `npm run format` | Format both frontend and backend code |
| `npm run migrate` | Run database migrations |
| `npm run seed` | Seed the database with sample data |

## 🧪 Testing

### Frontend Testing
The frontend uses Cypress for end-to-end testing:
```bash
npm run test:frontend
# or
cd frontend && npm run cy:open
```

### Backend Testing
The backend uses pytest for unit and integration tests:
```bash
npm run test:backend
# or
cd backend && uv run pytest
```

## 🛠️ Configuration

### Environment Variables
The application uses several environment variables defined in `.env`:

- `POSTGRES_USER` - PostgreSQL username
- `POSTGRES_PASSWORD` - PostgreSQL password
- `POSTGRES_DB` - PostgreSQL database name
- `POSTGRES_PORT` - PostgreSQL port
- `DATABASE_URI` - Database connection string
- `BACKEND_PORT` - Backend service port
- `FRONTEND_PORT` - Frontend service port

### Database Migrations
When you make changes to the database models:

```bash
# Generate a new migration
npm run migrate:new "Description of model change"

# Apply migrations
npm run migrate
```

## 🤖 AI Integration Features

The application is designed with AI capabilities in mind:

- **AI-Powered Query Refinement**: Natural language processing to improve search queries
- **Dataset Summaries**: AI-generated summaries of complex datasets
- **Confidence Indicators**: Visual indicators showing AI confidence levels
- **Trust Markers**: Clear indicators of AI-generated vs. human-verified content
- **Progressive Disclosure**: Layered complexity to prevent overwhelming users

## ♿ Accessibility

The application follows WCAG 2.1 AA guidelines with:
- Proper semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- High contrast mode support
- Focus management

## 📊 Data Visualization

Built-in visualization capabilities for scientific datasets:
- Interactive plots using Plotly.js
- Time series visualization
- Statistical charts
- Geographic data mapping
- Network diagrams

## 🚀 Deployment

The application is designed for containerized deployment:

```bash
# Build production images
npm run build

# Deploy with Docker Compose
docker compose -f docker-compose.prod.yml up -d
```

## 🤝 Contributing

We welcome contributions to the STRUDEL Search Data Repositories project! 

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm run test`)
5. Commit your changes using conventional commits
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

Please read our [Contributing Guidelines](CONTRIBUTING.md) for more details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

This project utilizes the [STRUDEL Kit](https://github.com/strudel-science/strudel-kit) repository. Read more about [STRUDEL](https://strudel.science).

The design philosophy incorporates insights from scientific user research, emphasizing progressive disclosure and trust indicators for AI-assisted search experiences.

## 🐛 Issues

If you encounter any issues, please report them in the [GitHub Issues](https://github.com/strudel-science/strudel-kit/issues) section.

## 🌐 Links

- [STRUDEL Website](https://strudel.science)
- [STRUDEL Documentation](https://github.com/strudel-science/strudel-kit/tree/main/docs)
- [GitHub Repository](https://github.com/strudel-science/strudel-kit)