# Methodology

## Data Pipeline
1. **Raw Data**: 9,994 rows from the Superstore sales dataset.
2. **Cleaning**: Column names normalized, dates parsed with `dayfirst=True` (European format).
3. **Modeling**: SQLite database with 3 tables (orders, products, sales).
4. **Analysis**: Python EDA for KPIs, trends, and product/category performance.
5. **Dashboarding**: Power BI interactive dashboard with DAX measures.

## EDA Approach
- Calculated KPIs: total sales, total profit, profit margin, average order value.
- Time series: monthly aggregation for sales and profit trends.
- Category: aggregated by category and sub-category for performance comparison.
- Regional: profit margins by geographic region.

## SQL Queries
- KPI queries: aggregates over all sales records.
- Trend queries: grouped by month for time series.
- Category queries: grouped by category/sub-category for performance.
- Discount queries: binned discounts to assess profitability impact.
