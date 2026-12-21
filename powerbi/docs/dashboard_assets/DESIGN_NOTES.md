# Power BI Dashboard Design Notes

## Pages

### Page 1: Executive Overview
- 4 KPI cards at top (Total Sales, Total Profit, Margin %, Orders)
- Region and Segment slicers on left
- Monthly sales trend line chart below KPIs

### Page 2: Sales & Profit Analysis  
- Monthly sales vs profit dual-axis line chart
- Stacked bar: Sales by category, colored by sub-category
- Bubble scatter: Sales vs profit, sized by quantity, colored by category
- Filters: Country, State, Ship Mode

### Page 3: Product & Regional Performance
- Top 10 products horizontal bar
- Grouped bar: Sales and profit by region
- Column chart: Order count by discount band
- KPI cards: Total discount % share, No-discount orders

## Data Source
- File: `data/cleaned/Superstore_cleaned.csv`
- Columns: 19 (row_id through profit)
- Date fields: order_date, ship_date (already datetime)

## DAX Measures
See `powerbi/notebook/DAX_MEASURES.txt` for complete list.

## Design Principles
- Corporate color scheme (blue/teal palette)
- Hide decimal places on currency values
- Add page numbers and navigation buttons
- Tooltip: "Sales/Profit/Margin" on hover for all KPI cards
