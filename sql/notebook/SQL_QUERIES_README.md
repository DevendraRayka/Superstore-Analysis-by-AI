# SQL Queries, Superstore Analytics

This folder contains the database schema and analytical queries for the Superstore project.

## Database Setup

```bash
# From the project root, run the import script to load data into SQLite
python sql/import.py
```

This creates `superstore.sqlite` with three tables:

| Table | Rows | Description |
|-------|------|-------------|
| orders | 5,009 | One row per unique order (customer, location, dates) |
| products | 1,862 | One row per unique product (category, sub-category, name) |
| sales | 9,994 | Line items (order_id, product_id, sales, quantity, discount, profit) |

## Available Queries (in `sql/queries.sql`)

Each query below can be copied into the SQLite CLI or run programmatically.

### 1. Total KPIs

```sql
SELECT
    COUNT(DISTINCT s.order_id) AS order_count,
    ROUND(SUM(s.sales), 2) AS total_sales,
    ROUND(SUM(s.profit), 2) AS total_profit,
    ROUND(SUM(s.profit) / SUM(s.sales) * 100, 2) AS profit_margin_pct,
    ROUND(AVG(s.sales), 2) AS avg_order_value
FROM sales s;
```

**Result:** 5,009 orders, $2,297,200.86 total sales, $286,397.02 total profit, 12.47% margin, $458.61 avg order value.

### 2. Monthly Trend
Groups sales and profit by month. Useful for spotting seasonal patterns.

### 3. Category Performance
Aggregates by category and sub-category with order counts, sales, profit, and margins.

### 4. Top 10 Products
Returns the 10 highest-revenue products with profit margins and total quantities.

### 5. Regional Performance
Aggregates by region and state with margins.

### 6. Discount Impact
Bins discounts into bands (none, 1-20%, 21-40%, 41-60%, 60%+) and shows margin by band. Useful for evaluating whether deeper discounts improve volume enough to offset margin loss.

## Running Queries

```bash
sqlite3 superstore.sqlite < sql/queries.sql
```

Or use Python:

```python
import sqlite3
conn = sqlite3.connect('superstore.sqlite')
cur = conn.cursor()
cur.execute("SELECT * FROM sales LIMIT 5")
print(cur.fetchall())
```
