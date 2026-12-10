# PaySplit

**Automated salary splitting and money allocation platform.**

PaySplit helps users automatically distribute incoming salary across savings and multiple beneficiaries based on rules they configure. Once a salary payment is received into a user's dedicated collection account, PaySplit calculates the allocations and executes transfers according to the user's instructions.

## Project Overview

PaySplit is being developed as a full-stack fintech application with a web frontend, backend API, database, and third-party financial integrations.

### Example

A user receives a monthly salary of ₦600,000 and configures the following allocation rules:

| Destination | Allocation |
|---|---:|
| Beneficiary 1 | 10% |
| Mother | ₦100,000 |
| Brother | ₦50,000 |
| Savings | ₦200,000 |

When the salary is received, PaySplit calculates and executes the configured allocations while maintaining a transaction record for every movement.

## Core Features

The target product includes:

- **Authentication:** Secure user registration, login, and account management.
- **Identity Verification (KYC):** Identity verification using Nigerian NIN/BVN checks and a liveness check.
- **Collection Account:** A dedicated account for receiving salary payments.
- **Savings Wallet:** A wallet for retaining the portion of salary allocated to savings.
- **Beneficiary Management:** Add and manage recipients of automatic transfers.
- **Split Rules:** Configure allocations using fixed amounts, percentages, or a combination of both.
- **Automatic Splitting:** Execute allocations when a salary payment is received.
- **Manual Splitting:** Allow users to initiate an eligible split manually.
- **Transaction History:** View completed, pending, and failed transactions.
- **Dashboard:** Monitor balances, upcoming splits, and previous activity.
- **Notifications:** Receive updates about successful splits, failed transfers, and other important events.
- **Receipts and Statements:** Access records of financial activity.

## Current Implementation Status

The project is under active development. The following table distinguishes implemented frontend work from features that still require backend integration.

| Module | Current status |
|---|---|
| Frontend project setup | Implemented |
| Authentication screens | Frontend implemented |
| Shared authentication layout | Implemented |
| Reusable bottom navigation | Implemented |
| Wallet overview | Frontend implemented |
| Wallet details | Frontend implemented |
| Wallet activity and filters | Frontend implemented |
| Wallet creation flow | Frontend implemented |
| Beneficiary overview and empty state | Frontend implemented |
| Add beneficiary form | Frontend implemented |
| Beneficiary details | Frontend implemented |
| Transaction details | Frontend implemented with sample data |
| Split Rules | Pending implementation |
| Backend API integration | Pending |
| Persistent database operations | Pending |
| Live bank-account validation | Pending |
| Payment-provider integration | Pending |
| KYC provider integration | Pending |

**Implementation note:** The Wallet and Beneficiary screens currently use frontend sample data and local navigation state. Records and balances are not yet persisted in PostgreSQL, and no real transfers or financial transactions are being executed.

## Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React + TypeScript | User interface and application logic |
| Build Tool | Vite | Frontend development and bundling |
| UI Framework | Bootstrap 5 | Responsive styling and components |
| Icons | Bootstrap Icons | Interface icons |
| Routing | React Router | Client-side navigation |
| HTTP Client | Axios | Frontend-to-backend communication |
| Backend | Python + Flask | REST API and business logic |
| ORM | Flask-SQLAlchemy | Database models and queries |
| Database Migrations | Flask-Migrate | Database schema management |
| Authentication | Flask-JWT-Extended | API token handling |
| Database | PostgreSQL | Persistent application data |
| Payment Integration | Paystack | Payment and transfer sandbox integration |
| KYC Integration | Dojah | Nigerian identity verification |
| Version Control | Git + GitHub | Source control and collaboration |
| Deployment | Vercel / Render | Frontend and backend hosting |

## Project Structure

```text
paysplit/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── common/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── extensions.py
│   │   └── __init__.py
│   ├── tests/
│   ├── config.py
│   ├── run.py
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Node.js and npm
- Python
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Perfected1/paysplit.git
cd paysplit
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend development server will be available at:

```text
http://localhost:5173
```

### 3. Backend Setup

Open another terminal from the project root:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment.

**Windows PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

**macOS/Linux:**

```bash
source venv/bin/activate
```

Install the backend dependencies:

```bash
pip install -r requirements.txt
```

Configure the backend environment variables in a `.env` file:

```env
DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/paysplit_db
JWT_SECRET_KEY=YOUR_SECRET_KEY
CORS_ORIGINS=http://localhost:5173
```

Replace the placeholder values with your local configuration. Never commit `.env` files or expose provider API credentials.

Start the backend:

```bash
python run.py
```

### 4. Database Setup

Create a PostgreSQL database named:

```text
paysplit_db
```

Once the Flask application and migrations have been configured, initialize and apply migrations:

```bash
flask db init
flask db migrate -m "Initial database migration"
flask db upgrade
```

Run migration initialization only once per project.

## Integrations

PaySplit is designed to use provider integrations in test or sandbox environments.

| Integration | Provider | Purpose |
|---|---|---|
| Identity Verification | Dojah | NIN/BVN verification and liveness checks |
| Payments | Paystack | Payment collection and transfer workflows |
| Authentication | Application authentication | Secure user identity and session management |
| Hosting | Vercel and Render | Application deployment |

Provider accounts and credentials must be configured independently. No real-money transactions are intended for this assessment.

## Financial Integrity and Security

Because PaySplit handles financial allocations, accuracy, traceability, and transaction safety are fundamental requirements.

The implementation will account for:

- Monetary calculations using integer kobo rather than floating-point naira values.
- Validation of allocation rules against the available salary balance.
- A reliable transaction ledger recording financial movements.
- Atomic database operations for financial state changes.
- Idempotency controls to prevent duplicate transfers when operations are retried.
- Transfer failure handling and reconciliation.
- Authorization checks and KYC restrictions before disbursement.
- Secure storage and handling of credentials and personal information.
- Protection against duplicate automatic splits for the same pay cycle.

A user's external bank account will not be debited to fund a split. Allocations will be funded from the user's PaySplit collection account.

## Design Reference

The web application is being developed to follow the supplied PaySplit Figma designs.

- [PaySplit Figma Designs](https://www.figma.com/design/lvhOGOmnrBQYJDRNdbIP9D/PaySplit?node-id=1-8&t=cN3gkEO1ZQnKDdL3-1)
- [Project Scope](https://docs.google.com/document/d/1q6TDxvXVgaL7TXoS0pa1--2LTcRIdUVRk9yKwuHOMUs/copy)
- [Product Requirement Document](https://docs.google.com/document/d/1UsvaidInrOr8-MqEGXFQdBpvZoyL9EnBXORd4yPBlQM/copy)

## Development Approach

Development is organized around delivering a functional end-to-end product within the assessment's one-week timebox.

The implementation prioritizes:

1. Application foundation and user authentication.
2. KYC verification and account setup.
3. Collection account and savings wallet.
4. Beneficiary management and split-rule configuration.
5. Allocation engine and payment integrations.
6. Transaction ledger, history, and notifications.
7. Testing, deployment, and product demonstration.

The priority is a smaller, reliable, and demonstrable product rather than a broad implementation with incomplete financial workflows.

## Assessment Deliverables

- Full-stack application source code.
- Working deployment on a free hosting platform.
- Three-to-five-minute product demonstration.
- Tool-choice writeup documenting the selected technologies, platforms, providers, and reasons for their selection.

## Project Status

**Under active development.**

This repository is being developed as part of the Talent Nation Full Stack Engineer assessment.

**PaySplit — Your salary. Your rules. Automatically.**
