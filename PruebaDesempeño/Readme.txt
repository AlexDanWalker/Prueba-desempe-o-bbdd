Readme:

# Financial Data Management System (ExpertSoft - PD test)

## Description
A small financial data management backend + minimal frontend to normalize and manage fintech transaction data (Nequi, Daviplata, ...). The system stores clients, platforms, invoices and transactions and provides CSV bulk import, CRUD endpoints and reporting queries.

## Tech stack
- Node.js + Express
- MySQL (InnoDB)
- CSV parsing: csv-parser
- Multer for file uploads
- Frontend: Bootstrap (static file)

## Files provided
- `database.sql` - DDL to create database `pd_daniel_ariza_clan` and tables
- `server.js`, `config/db.js` - Express server and DB connection
- `routers/` - CRUD routers: clients, platforms, transactions, invoices, import, reports
- `controllers/importController.js` - CSV import controller
- `public/clients.html` - Minimal frontend for clients CRUD
- `.env` (recommended) - to set DB credentials

## How to run (local)
1. Create database and tables:
   - `mysql -u root -p < database.sql`
   - Or run the SQL inside a GUI like MySQL Workbench.

2. Create `.env` in project root:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=pd_daniel_ariza_clan
PORT=3000


3. Install dependencies:
npm install express mysql2 csv-parser multer dotenv cors

 
4. Create uploads folder:
mkdir uploads
5.  Start server: node server.js

Server will run on `http://localhost:3000`. The frontend is served at `http://localhost:3000/clients.html`.

## CSV import
- Endpoint: `POST /api/import/transactions`
- Form field: `file` (multipart/form-data)
- Required CSV columns (headers): `transaction_date,amount,platform_id,client_id`
- Optional: `invoice_id,reference`
- Example CSV row:

transaction_date,amount,platform_id,client_id,invoice_id,reference
2025-07-05 10:00:00,50000,1,1,1,partial payment


## Required advanced queries (exposed in API)
1. Total paid by each client
 - `GET /api/reports/total-per-client`
2. Invoices pending with client and transaction info
 - `GET /api/reports/pending-invoices`
3. Transactions by platform
 - `GET /api/reports/transactions-by-platform?platform=Nequi`

## Postman collection
Create requests for:
- CRUD: `/api/clients` (GET, POST, PUT, DELETE)
- CRUD for platforms, transactions, invoices (similar)
- Import: POST `/api/import/transactions` (form-data -> file)
- Reports: the 3 GET endpoints above

## Normalization summary
- Original data posted in multiple Excel sheets with repeated groups.
- Normalized entities:
- `clients` (client data)
- `platforms` (Nequi, Daviplata, etc.)
- `invoices` (per client)
- `transactions` (one row per payment, linked to platform/client/invoice)
- This schema adheres to 1NF (atomic fields), 2NF (no partial dependencies) and 3NF (no transitive dependencies — invoice totals are stored only in invoices, platform metadata in `platforms`, etc.)

## Developer
- Name: Daniel Alexander Ariza (replace as needed)
- Clan: (your clan)
- Email: your-email@example.com
