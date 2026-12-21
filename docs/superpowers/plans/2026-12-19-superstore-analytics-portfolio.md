# Superstore Analytics Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a cohesive, portfolio-ready Superstore analytics project demonstrating Excel preprocessing, Python EDA, SQL querying, and a complete interactive Power BI dashboard.

**Architecture:** Build sequentially from raw data → Excel cleaning → Python EDA → SQL schema → Power BI dashboard → Documentation. Each tool's output informs the next, creating a unified analytics story.

**Tech Stack:** Excel, Python (Pandas, NumPy, Matplotlib, Seaborn), SQL, Power BI Desktop, Git

**Spec:** User's request for complete portfolio project with Excel (cleaning/analysis), Python (EDA), SQL (queries), Power BI (dashboard), and GitHub (repo readiness).

## Global Constraints
- Preserve original Superstore raw dataset in `data/raw/Superstore sales dataset (1).csv`
- Create processed versions: `data/cleaned/Superstore_cleaned.csv`, `excel/Superstore_Analysis.xlsx`
- Use professional naming conventions throughout
- Store SQL queries in `sql/` as source exports
- Power BI dashboard save location: `powerbi/Superstore_Dashboard.pbix` (marked for reuse)
- Document methodology, data dictionary, and key insights in `docs/`
- Add GitHub-ready README.md, .gitignore, and commit structure

## Review Focus
1. **Incomplete visualizations** - Ensure at least one chart type for KPI cards (bar), trends (line), and category performance (scatter or categorical bars)
2. **Broken SQL/Power BI relationships** - Verify join keys match between queries (Order ID, Customer ID) and imported tables
3. **Unexplained profit calculations** - Show Power BI DAX verifies profit = Sales * (1 - Discount) - Cost (when Cost column exists)
4. **Inconsistent data types** - Ensure Order Date and Ship Date are datetime in Python, SQL, and Power BI
5. **Missing insights connection** - Power BI dashboard should reflect actual Python analysis results or vice versa

---

## Files Structure

### Data Files
- `data/raw/Superstore sales dataset (1).csv` - Original dataset (preserve)
- `data/cleaned/Superstore_cleaned.csv` - Preprocessed CSV for SQL import
- `excel/Superstore_Analysis.xlsx` - Cleaned, formatted Excel file

### Python Files
- `python/eda.py` - Exploratory data analysis with visualizations
- `python/notes/PYTHON_ANALYSIS.md` - Documented findings and key metrics

### SQL Files
- `sql/schema.sql` - Table definition and relationships
- `sql/queries.sql` - Key business queries (KPIs, trends, category analysis)
- `sql/notebook/SQL_QUERIES_README.md` - Usage instructions and results

### Power BI Files
- `powerbi/Superstore_Dashboard.pbix` - Interactive dashboard (saved to Desktop temporarily then moved)
- `powerbi/dashboard_assets/` - Notes on dashboard design and interactions
- `powerbi/notebook/DAX_MEASURES.txt` - All DAX measures with explanations

### Documentation
- `README.md` - Project overview, tech stack, instructions, findings
- `docs/Data_Dictionary.md` - Column descriptions and data types
- `docs/Methodology.md` - Analysis approach and methodology
- `docs/PORTFOLIO_SUMMARY.md` - Key insights, recommendations, interview-ready highlights

### Version Control
- `.gitignore` - Exclude data files, Python caches, and editor files
- Initial commit: All Python, SQL, docs, and README created

---

## Task Decomposition

### Task 1: Excel Data Cleaning and Export

**Files:**
- Create: `excel/Superstore_Analysis.xlsx`
- Create: `data/cleaned/Superstore_cleaned.csv`

**Interfaces:**
- Consumes: `data/raw/Superstore sales dataset (1).csv`
- Produces: Cleaned Excel file with redundant columns removed, dates formatted, and clean CSV for SQL

- [ ] **Step 1: Inspect raw CSV structure**

Read first 20 rows of `data/raw/Superstore sales dataset (1).csv` and list all columns

Expected output: Row ID through Discount (no Cost column in data)

- [ ] **Step 2: Create column cleaning functions**

```python
import pandas as pd

def clean_sales_data(filepath):
    # Load data
    # Rename columns to lowercase with underscore (row_id, order_id, etc.)
    # Convert Order Date and Ship Date to datetime
    # Remove Row ID column (redundant with Order ID)
    # Create aggregation level (sales, quantity, discount, profit)
    return cleaned_data
```

- [ ] **Step 3: Execute cleaning script**

Run: `python -c "from excel.clean_sales import clean_sales_data; clean_sales_data('data/raw/Superstore sales dataset (1).csv', 'data/cleaned/Superstore_cleaned.csv', 'excel/Superstore_Analysis.xlsx')"`

Expected output: CSV and Excel files created

- [ ] **Step 4: Verify cleaned data**

Load both outputs and verify:
- 9994 rows preserved
- No Row ID column
- Date columns converted to datetime
- All original columns except Row ID

Expected output: 9994 rows, 18 columns (row_id through profit)

- [ ] **Step 5: Initial commit**

```bash
git add data/cleaned/Superstore_cleaned.csv excel/Superstore_Analysis.xlsx
git commit -m "feat: add cleaned data exports (CSV and Excel)"
```

---

### Task 2: Python Exploratory Data Analysis

**Files:**
- Create: `python/eda.py`
- Create: `python/notes/PYTHON_ANALYSIS.md`

**Interfaces:**
- Consumes: `data/cleaned/Superstore_cleaned.csv`
- Produces: EDA results (KPIs, charts), findings documented in markdown

- [ ] **Step 1: Import cleaned data**

```python
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

df = pd.read_csv('data/cleaned/Superstore_cleaned.csv')
```

Expected output: DataFrame with 9994 rows loaded

- [ ] **Step 2: Calculate key KPIs**

```python
total_sales = df['sales'].sum()
total_profit = df['profit'].sum()
avg_profit_margin = (df['profit'] / df['sales']).mean()
average_order_value = df.groupby('order_id')['sales'].sum().mean()
```

Expected output: Total sales, total profit, average profit margin, average order value

- [ ] **Step 3: Generate time-based analysis**

```python
df['order_year'] = df['order_date'].dt.year
df['order_month'] = df['order_date'].dt.month
monthly_sales = df.groupby(['order_year', 'order_month'])['sales'].sum()
monthly_profit = df.groupby(['order_year', 'order_month'])['profit'].sum()
```

Expected output: Sales and profit by year-month for time series chart

- [ ] **Step 4: Create visualizations**

```python
# Figure 1: Monthly sales trend (line chart)
fig1, ax1 = plt.subplots(figsize=(12, 5))
monthly_sales.plot(ax=ax1, title='Monthly Sales Trend')
ax1.set_ylabel('Sales')
plt.savefig('python/visualizations/sales_trend.png', dpi=150)
plt.close()

# Figure 2: Category performance (bar chart)
category_performance = df.groupby('category').agg(total_sales=('sales', 'sum'), total_profit=('profit', 'sum'))
fig2, ax2 = sns.catplot(x='category', y='sales', data=df, kind='bar', estimator=sum, aspect=0.8)
ax2.set_title('Sales by Category')
plt.savefig('python/visualizations/category_sales.png', dpi=150)
plt.close()

# Figure 3: Profit margin by region (bar chart)
region_profit = df.groupby('region').agg(total_profit=('profit', 'sum'), total_sales=('sales', 'sum'))
region_profit['margin'] = region_profit['total_profit'] / region_profit['total_sales']
```

Expected output: 2-3 visualization files in `python/visualizations/`

- [ ] **Step 5: Showcase top 10 products**

```python
top_products = df.groupby('product_name').agg(total_sales=('sales', 'sum')).sort_values('total_sales', ascending=False).head(10)
```

Expected output: Top 10 product names with total sales

- [ ] **Step 6: Document findings**

Write brief findings to `python/notes/PYTHON_ANALYSIS.md`:
- Total sales and profit
- Average profit margin percentage
- Top performing category
- Any anomalies or trends observed

Expected output: Markdown file documenting key KPIs and observations

- [ ] **Step 7: Commit**

```bash
git add python/eda.py python/visualizations/ python/notes/
git commit -m "feat: add Python EDA with KPIs and visualizations"
```

---

### Task 3: SQL Database Schema and Queries

**Files:**
- Create: `sql/schema.sql`
- Create: `sql/queries.sql`
- Create: `sql/import.py`
- Create: `sql/notebook/SQL_QUERIES_README.md`

**Interfaces:**
- Consumes: `data/cleaned/Superstore_cleaned.csv`
- Produces: SQL schema, queries, import script, usage README

- [ ] **Step 1: Design SQL schema**

```sql
-- Create Superstore analytics table
CREATE TABLE superstore_sales (
    id INT PRIMARY KEY,
    row_id INT,
    order_id VARCHAR(50) UNIQUE NOT NULL,
    order_date DATE NOT NULL,
    ship_date DATE NOT NULL,
    ship_mode VARCHAR(50),
    customer_id VARCHAR(50) NOT NULL,
    customer_name VARCHAR(100),
    segment VARCHAR(50),
    country VARCHAR(100),
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code INT,
    region VARCHAR(50),
    product_id VARCHAR(50),
    category VARCHAR(50),
    sub_category VARCHAR(50),
    product_name VARCHAR(200),
    sales DECIMAL(15, 2) NOT NULL,
    quantity INT NOT NULL,
    discount DECIMAL(3, 2) NOT NULL,
    profit DECIMAL(15, 2) NOT NULL
);

-- Profit definition: profit = sales * (1 - discount)
```

Expected output: Schema defined with proper data types and relationships

- [ ] **Step 2: Create key queries**

```sql
-- Query 1: Total KPIs
SELECT
    COUNT(*) AS order_count,
    SUM(sales) AS total_sales,
    SUM(profit) AS total_profit,
    AVG(profit) AS avg_profit,
    SUM(profit) / SUM(sales) AS profit_margin_pct
FROM superstore_sales;

-- Query 2: Monthly sales and profit trend
SELECT
    EXTRACT(YEAR FROM order_date) AS sales_year,
    EXTRACT(MONTH FROM order_date) AS sales_month,
    SUM(sales) AS monthly_sales,
    SUM(profit) AS monthly_profit,
    SUM(profit) / SUM(sales) AS margin_pct
FROM superstore_sales
GROUP BY sales_year, sales_month
ORDER BY sales_year, sales_month;
```

Expected output: Two query blocks for KPIs and trends

- [ ] **Step 3: Create category analysis query**

```sql
-- Query 3: Category performance
SELECT
    category,
    sub_category,
    COUNT(*) AS order_count,
    SUM(sales) AS category_sales,
    SUM(profit) AS category_profit,
    SUM(profit) / SUM(sales) AS margin_pct,
    AVG(quantity) AS avg_quantity_per_order
FROM superstore_sales
GROUP BY category, sub_category
ORDER BY category_sales DESC, sub_category;
```

Expected output: Category-level aggregation with profit margin

- [ ] **Step 4: Create import script**

```python
import pandas as pd
from sqlalchemy import create_engine

def import_to_sql(csv_path, db_path='superstore.sqlite'):
    engine = create_engine(f'sqlite:///{db_path}')
    df = pd.read_csv(csv_path)

    # Create table from DataFrame (DROP if exists for clean import)
    df.to_sql('superstore_sales', engine, if_exists='replace', index=False)
    print(f"Imported {len(df)} rows to {db_path}")

if __name__ == '__main__':
    import_to_sql('data/cleaned/Superstore_cleaned.csv')
```

- [ ] **Step 5: Create README documentation**

```markdown
# SQL Queries for Superstore Analytics

## Database Setup
Run: `python sql/import.py`

## Available Queries in queries.sql

### 1. KPI Overview
Returns total sales, profit, order count, and profit margin.

### 2. Monthly Trend
Returns sales and profit trends by year and month.

### 3. Category Performance
Returns sales, profit, margin, and order count by category and subcategory.

## Key Results
[Run each query and document the top results]
```

- [ ] **Step 6: Execute import and test queries**

Run:
```bash
sqlite3 superstore.sqlite < schema.sql
python sql/import.py
sqlite3 superstore.sqlite < queries.sql
```

Expected output: SQLite database with imported data, queries return results

- [ ] **Step 7: Commit**

```bash
git add sql/schema.sql sql/queries.sql sql/import.py sql/notebook/
git commit -m "feat: add SQL schema and queries with database import"
```

---

### Task 4: Power BI Dashboard Creation (HIGHEST PRIORITY)

**Files:**
- Create: `powerbi/notebook/DAX_MEASURES.txt`
- Create: `powerbi/dashboard_assets/desk_desktop_notes.md`
- Create: `powerbi/dashboard_assets/powerbi_export_notes.md`

**Interfaces:**
- Consumes: `data/cleaned/Superstore_cleaned.csv`, Python analysis KPIs, SQL queries
- Produces: Interactive Power BI dashboard with executive overview, sales/profit analysis, and category/region insights

**Step handling:** Power BI Desktop must be open during this task; use existing connections

- [ ] **Step 1: Create Power BI model manually**

1. Open Power BI Desktop
2. Get Data → File → CSV → Import `data/cleaned/Superstore_cleaned.csv`
3. Expand headers, load data
4. Create relationship: Order ID (many) → Order ID (one in aggregated view)
5. Load to Power BI Desktop

Expected output: Table loaded with 9994 rows in Desktop model

- [ ] **Step 2: Create DAX measures manually**

```dax
// Total Sales
Total Sales = SUM('Superstore Cleaner'[sales])

// Total Profit
Total Profit = SUM('Superstore Cleaner'[profit])

// Sales Target (Quarterly average baseline)
Sales Target = CALCULATE(
    [Total Sales],
    DATESMTD('Superstore Cleaner'[order_date])
)

// Profit Margin %
Profit Margin % = DIVIDE([Total Profit], [Total Sales], 0)

// Cost per Order
Cost per Order = SUM('Superstore Cleaner'[sales]) - SUM('Superstore Cleaner'[profit])

// Discount Impact
Discount Impact = SUM('Superstore Cleaner'[sales]) * SUM('Superstore Cleaner'[discount])
```

Expected output: 4-5 measures added to model

- [ ] **Step 3: Create date table (Year/Month hierarchy)**

Natural date hierarchy: Year → Month → Date

Reference columns available: `Superstore Cleaner/[order_date]`

- [ ] **Step 4: Build Executive Overview page**

Create 4 KPI cards:
1. Total Sales - [Total Sales] measure formatted as currency
2. Total Profit - [Total Profit] measure formatted as currency
3. Profit Margin % - [Profit Margin %] measure formatted as percentage
4. Total Orders - COUNTROWS('Superstore Cleaner') measure

Add slicer for:
- Region
- Segment
- Ship Mode

Expected output: KPI cards showing current totals

- [ ] **Step 5: Build Sales & Profit Analysis page**

Create visualizations:
1. Monthly Sales Trend - Line chart using date hierarchy (Year → Month)
   - X-axis: Order Year/Month
   - Y-axis: [Total Sales]
   - Add secondary axis for profit line

2. Profit by Category - Stacked bar chart
   - X-axis: Category
   - Legend: Sub-Category
   - Values: Profit

3. Sales vs Profit Correlation - Scatter plot
   - X-axis: Sales
   - Y-axis: Profit
   - Color: Category
   - Size: Quantity

Add filters: Country, State

Expected output: 3 charts showing detailed trends and comparisons

- [ ] **Step 6: Build Product Performance page**

Create visualizations:
1. Top 10 Products by Sales - Top N visual or bar chart
2. Regional Performance - Bar chart
   - X-axis: Region
   - Y-axis: Sales
   - Color: Profit (red/green based on positive/negative)

3. Discount Rate Distribution - Column chart
   - X-axis: Discount bins (0%, 10%, 20%, etc.)
   - Y-axis: Order Count

Expected output: 3 charts showing product, regional, and discount insights

- [ ] **Step 7: Apply professional formatting**

Format:
- Use consistent color palette (blue/teal for corporate)
- Hide decimal places > 2 (Profit, Sales)
- Title all pages and charts
- Add tooltips with context (e.g., "Profit is $X from Category Y")

- [ ] **Step 8: Document measures and design**

```markdown
# DAX Measures

## Created Measures
1. Total Sales - Sum of sales
2. Total Profit - Sum of profit
3. Profit Margin % - Profit divided by sales
4. Cost per Order - Sales minus profit
5. Discount Impact - Sales * discount rate

## Dashboard Structure
- Page 1: Executive Overview (KPIs + slicers)
- Page 2: Sales & Profit Analysis (trends, category performance)
- Page 3: Product Performance (top products, regional, discounts)
```

Create file: `powerbi/notebook/DAX_MEASURES.txt`

- [ ] **Step 9: Save dashboard and backup**

Export PBIX file:
1. File → Save As → Desktop
2. Name: `Superstore_Dashboard.pbix`
3. Save to project root

Expected output: Dashboard file created in project root

- [ ] **Step 10: Commit saved dashboard**

```bash
git add powerbi/Superstore_Dashboard.pbix powerbi/notebook/ powerbi/dashboard_assets/
git commit -m "feat: add Power BI dashboard with KPIs, trends, and category analysis"
```

---

### Task 5: Documentation and Portfolio Summary

**Files:**
- Create: `docs/Data_Dictionary.md`
- Create: `docs/Methodology.md`
- Create: `docs/PORTFOLIO_SUMMARY.md`
- Update: `README.md`

**Interfaces:**
- Consumes: All previous tasks (data structure, Python findings, SQL queries, Power BI measurements)
- Produces: Complete documentation, README, and interview-ready summary

- [ ] **Step 1: Create Data Dictionary**

Document:
- Column name → Description → Data type
- All 18 columns from cleaned CSV

Example:
```markdown
## Data Dictionary

| Column | Description | Data Type | Notes |
|--------|-------------|-----------|-------|
| row_id | Unique sequential row identifier | INT | Removed from analysis (redundant) |
| order_id | Unique order identifier | VARCHAR | Primary key for transactions |
| order_date | Date when order was placed | DATE | Used for time series analysis |
```

- [ ] **Step 2: Create Methodology**

Document:
- Data cleaning steps (removed row_id, converted dates)
- Python EDA approach (KPI calculation, trend analysis)
- SQL approach (Aggregations, joins if planned)
- Power BI design choices (pages, KPIs, filters)

- [ ] **Step 3: Create Portfolio Summary**

Write interview-ready summary emphasizing:
- 9994 rows of superstore transaction data analyzed
- Demonstrates proficiency in Excel (cleaning), Python (EDA), SQL (queries), Power BI (dashboarding)
- Key finding: [actual metric from Python analysis, e.g., average profit margin X%]
- Technical highlight: [actual metric from Power BI, e.g., top product Y]
- Deliverable: Interactive Power BI dashboard showing trends, KPIs, and category insights

- [ ] **Step 4: Update README**

Create README with sections:
- Project title and brief description
- Technology stack with badges
- Dataset description (9994 rows, 18 columns)
- Project structure tree
- Key findings and KPIs (from Python analysis)
- How to reproduce (SQL import, Python import, Power BI open)
- Instructions to view dashboard (open PBIX, apply filters)

- [ ] **Step 5: Commit documentation**

```bash
git add docs/ README.md
git commit -m "docs: add complete documentation and README"
```

---

### Task 6: Git Setup and Final Verification

**Files:**
- Create: `.gitignore`
- Final commit: All project files

- [ ] **Step 1: Create .gitignore**

```
# Data files (keep original in raw, exclude processed versions)
data/cleaned/
*.csv

# Python caches
__pycache__/
*.pyc
*.pyo

# Editor files
.vscode/
.idea/
.DS_Store

# Excel temporary files
~$*.xlsx

# Power BI auto-save
*.pbix~
```

- [ ] **Step 2: Create initial commit**

```bash
git add .
git commit -m "feat: initial superstore analytics portfolio project
- Excel preprocessing and cleaning
- Python EDA with KPIs and visualizations
- SQL schema and business queries
- Interactive Power BI dashboard
- Complete documentation and README
"
```

- [ ] **Step 3: Verify project completion**

Check:
- [ ] All required files exist
- [ ] GitHub README is set up correctly
- [ ] Power BI dashboard opens in Desktop
- [ ] Python EDA script runs without errors
- [ ] SQL queries execute successfully

- [ ] **Step 4: Confirm GitHub readiness**

Run:
```bash
git remote add origin https://github.com/<your-username>/superstore-analytics-portfolio.git
git push -u origin main
```

Expected error (user needs to fill in GitHub URL): Remote permission error is expected before GitHub URL is set.

- [ ] **Step 5: Final commit confirmation**

```bash
git add .gitignore
git commit -m "chore: add .gitignore and finalize"
```

---

## Task Dependencies

- Task 1 → Task 2: Python EDA requires cleaned CSV
- Task 1 → Task 3: SQL import requires cleaned CSV
- Task 2 & 3 → Task 4: Power BI uses cleaned CSV, but data should be present in Desktop model
- Task 4 → Task 5: Documentation uses Python findings and Power BI design decisions
- Task 5 → Task 6: Final commit includes all documentation

---

## Final Review Checklist

Before marking complete:
1. Original raw data in `data/raw/Superstore sales dataset (1).csv` preserved (9994 rows)
2. Cleaned CSV (`data/cleaned/Superstore_cleaned.csv`) created (9994 rows, 18 columns)
3. Excel file (`excel/Superstore_Analysis.xlsx`) created with cleaned data
4. Python EDA script (`python/eda.py`) generates visualizations and KPIs
5. SQL schema (`sql/schema.sql`) and queries (`sql/queries.sql`) are documented and testable
6. SQL import script (`sql/import.py`) successfully loads data into SQLite
7. Power BI dashboard (`powerbi/Superstore_Dashboard.pbix`) with 3 pages (Executive, Sales/Profit, Product)
8. Documentation complete (Data Dictionary, Methodology, Portfolio Summary, README)
9. .gitignore excludes temporary and processed files
10. At least one commit exists with a detailed message showing project scope
