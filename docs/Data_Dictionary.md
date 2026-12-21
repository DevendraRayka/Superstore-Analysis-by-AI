# Data Dictionary

| Column | Type | Description |
|--------|------|-------------|
| order_id | TEXT | Unique identifier for each order. |
| order_date | DATE | Date the order was placed. |
| ship_date | DATE | Date the order was shipped. |
| ship_mode | TEXT | Shipping method (First/Second/Standard Class). |
| customer_id | TEXT | Unique customer identifier. |
| customer_name | TEXT | Full name of the customer. |
| segment | TEXT | Customer segment (Consumer, Corporate, Home Office). |
| country | TEXT | Country (United States in this dataset). |
| city | TEXT | Customer city. |
| state | TEXT | Customer state. |
| postal_code | TEXT | Customer postal code. |
| region | TEXT | Geographic region (Central, East, South, West). |
| product_id | TEXT | Unique product identifier. |
| category | TEXT | Product category (Furniture, Office Supplies, Technology). |
| sub-category | TEXT | Product sub-category. |
| product_name | TEXT | Product display name. |
| sales | REAL | Total sales amount for the order line. |
| quantity | INTEGER | Number of units ordered. |
| discount | REAL | Discount percentage applied (0-1 scale). |
| profit | REAL | Net profit after costs. |
