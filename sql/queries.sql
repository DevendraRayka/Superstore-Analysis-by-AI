-- Superstore Business Analysis Queries
-- Prerequisite: Run sql/import.py to load data into SQLite database

-- Query 1: Total KPIs
SELECT
    COUNT(DISTINCT s.order_id) AS order_count,
    ROUND(SUM(s.sales), 2) AS total_sales,
    ROUND(SUM(s.profit), 2) AS total_profit,
    ROUND(SUM(s.profit) / SUM(s.sales) * 100, 2) AS profit_margin_pct,
    ROUND(AVG(s.sales), 2) AS avg_order_value
FROM sales s;

-- Query 2: Monthly Sales and Profit Trend
SELECT
    strftime('%Y-%m', o.order_date) AS sales_month,
    ROUND(SUM(s.sales), 2) AS monthly_sales,
    ROUND(SUM(s.profit), 2) AS monthly_profit,
    ROUND(SUM(s.profit) / SUM(s.sales) * 100, 2) AS margin_pct
FROM orders o
JOIN sales s ON o.order_id = s.order_id
GROUP BY sales_month
ORDER BY sales_month;

-- Query 3: Category Performance
SELECT
    p.category,
    p.sub_category,
    COUNT(DISTINCT s.order_id) AS order_count,
    ROUND(SUM(s.sales), 2) AS category_sales,
    ROUND(SUM(s.profit), 2) AS category_profit,
    ROUND(SUM(s.profit) / SUM(s.sales) * 100, 2) AS margin_pct,
    ROUND(AVG(s.quantity), 2) AS avg_quantity_per_order
FROM products p
JOIN sales s ON p.product_id = s.product_id
GROUP BY p.category, p.sub_category
ORDER BY category_sales DESC, p.sub_category;

-- Query 4: Top 10 Products by Sales
SELECT
    p.product_name,
    p.category,
    p.sub_category,
    ROUND(SUM(s.sales), 2) AS total_sales,
    ROUND(SUM(s.profit), 2) AS total_profit,
    ROUND(SUM(s.profit) / SUM(s.sales) * 100, 2) AS margin_pct,
    SUM(s.quantity) AS total_quantity
FROM products p
JOIN sales s ON p.product_id = s.product_id
GROUP BY p.product_name, p.category, p.sub_category
ORDER BY total_sales DESC
LIMIT 10;

-- Query 5: Regional Performance
SELECT
    o.region,
    o.state,
    COUNT(DISTINCT s.order_id) AS order_count,
    ROUND(SUM(s.sales), 2) AS region_sales,
    ROUND(SUM(s.profit), 2) AS region_profit,
    ROUND(SUM(s.profit) / SUM(s.sales) * 100, 2) AS margin_pct
FROM orders o
JOIN sales s ON o.order_id = s.order_id
GROUP BY o.region, o.state
ORDER BY region_sales DESC;

-- Query 6: Discount Impact Analysis
SELECT
    CASE
        WHEN s.discount = 0 THEN 'No Discount'
        WHEN s.discount <= 0.2 THEN '1-20%'
        WHEN s.discount <= 0.4 THEN '21-40%'
        WHEN s.discount <= 0.6 THEN '41-60%'
        ELSE '60%+'
    END AS discount_band,
    COUNT(*) AS record_count,
    ROUND(SUM(s.sales), 2) AS band_sales,
    ROUND(SUM(s.profit), 2) AS band_profit,
    ROUND(SUM(s.profit) / SUM(s.sales) * 100, 2) AS margin_pct
FROM sales s
GROUP BY discount_band
ORDER BY MIN(s.discount);
