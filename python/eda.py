import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from pathlib import Path

BASE = Path(__file__).parent.parent
DATA = BASE / "data" / "cleaned" / "Superstore_cleaned.csv"
VIZ_DIR = Path(__file__).parent / "visualizations"
NOTES_DIR = Path(__file__).parent / "notes"
VIZ_DIR.mkdir(exist_ok=True)
NOTES_DIR.mkdir(exist_ok=True)

plt.style.use("seaborn-v0_8")
sns.set_style("whitegrid")

df = pd.read_csv(DATA, parse_dates=["order_date", "ship_date"])
print(f"Loaded {len(df)} rows, {len(df.columns)} columns")
print(f"Columns: {list(df.columns)}")

total_sales = df["sales"].sum()
total_profit = df["profit"].sum()
profit_margin = total_profit / total_sales * 100
n_orders = df["order_id"].nunique()
avg_order_value = total_sales / n_orders
print(f"\nTotal Sales: ${total_sales:,.2f}")
print(f"Total Profit: ${total_profit:,.2f}")
print(f"Profit Margin: {profit_margin:.1f}%")
print(f"Unique Orders: {n_orders}")
print(f"Avg Order Value: ${avg_order_value:,.2f}")

df["order_year"] = df["order_date"].dt.year
df["order_month"] = df["order_date"].dt.month

monthly = df.groupby(["order_year", "order_month"]).agg(
    sales=("sales", "sum"), profit=("profit", "sum")
).reset_index()
monthly["label"] = monthly["order_year"].astype(str) + "-" + monthly["order_month"].astype(str).str.zfill(2)

fig, ax = plt.subplots(figsize=(12, 5))
ax.plot(monthly["label"], monthly["sales"], marker="o", markersize=4, linewidth=1.5, label="Sales")
ax.plot(monthly["label"], monthly["profit"], marker="o", markersize=4, linewidth=1.5, label="Profit")
ax.set_title("Monthly Sales and Profit Trend", fontsize=14, fontweight="bold")
ax.set_xlabel("")
ax.set_ylabel("USD")
ax.legend()
ax.tick_params(axis="x", rotation=45)
plt.tight_layout()
plt.savefig(VIZ_DIR / "sales_trend.png", dpi=150)
plt.close()
print("\nSaved: sales_trend.png")

category_perf = df.groupby("category").agg(
    sales=("sales", "sum"), profit=("profit", "sum")
).reset_index()
category_perf["margin"] = (category_perf["profit"] / category_perf["sales"]) * 100

fig, ax = plt.subplots(figsize=(8, 5))
bars = sns.barplot(x="category", y="sales", data=category_perf, hue="category",
                   palette="Set2", legend=False, ax=ax)
for p in bars.patches:
    ax.annotate(f"${p.get_height():,.0f}", (p.get_x() + p.get_width() / 2, p.get_height()),
                ha="center", va="bottom", fontsize=9)
ax.set_title("Sales by Category", fontsize=14, fontweight="bold")
ax.set_ylabel("Total Sales (USD)")
plt.tight_layout()
plt.savefig(VIZ_DIR / "category_sales.png", dpi=150)
plt.close()
print("Saved: category_sales.png")

region_perf = df.groupby("region").agg(
    sales=("sales", "sum"), profit=("profit", "sum")
).reset_index()
region_perf["margin"] = (region_perf["profit"] / region_perf["sales"]) * 100
region_perf = region_perf.sort_values("margin", ascending=True)

fig, ax = plt.subplots(figsize=(8, 4))
colors = ["#d73027" if m < 0 else "#4575b4" for m in region_perf["margin"]]
sns.barplot(x="margin", y="region", data=region_perf, hue="region",
            palette=colors, legend=False, ax=ax, orient="h")
ax.set_title("Profit Margin by Region (%)", fontsize=14, fontweight="bold")
ax.set_xlabel("Profit Margin (%)")
plt.tight_layout()
plt.savefig(VIZ_DIR / "region_margin.png", dpi=150)
plt.close()
print("Saved: region_margin.png")

top_products = (df.groupby("product_name")["sales"].sum()
                .sort_values(ascending=False).head(10)
                .reset_index(name="total_sales"))
print("\nTop 10 Products by Sales:")
for _, row in top_products.iterrows():
    print(f"  {row['product_name'][:60]}: ${row['total_sales']:,.2f}")

findings = f"""# Python EDA Findings

## Key KPIs
- **Total Sales:** ${total_sales:,.2f}
- **Total Profit:** ${total_profit:,.2f}
- **Profit Margin:** {profit_margin:.1f}%
- **Unique Orders:** {n_orders:,}
- **Average Order Value:** ${avg_order_value:,.2f}

## Category Performance
| Category | Sales | Profit | Margin |
|----------|-------|--------|--------|
"""
for _, row in category_perf.iterrows():
    findings += f"| {row['category']} | ${row['sales']:,.0f} | ${row['profit']:,.0f} | {row['margin']:.1f}% |\n"

findings += """
## Region Performance
| Region | Sales | Profit | Margin |
|--------|-------|--------|--------|
"""
for _, row in region_perf.iterrows():
    findings += f"| {row['region']} | ${row['sales']:,.0f} | ${row['profit']:,.0f} | {row['margin']:.1f}% |\n"

findings += "\n## Top 5 Products\n"
for _, row in top_products.head(5).iterrows():
    findings += f"- {row['product_name'][:50]}: ${row['total_sales']:,.2f}\n"

findings += """
## Charts
- `python/visualizations/sales_trend.png` (monthly sales and profit trend)
- `python/visualizations/category_sales.png` (sales by product category)
- `python/visualizations/region_margin.png` (profit margin by region)
"""

(NOTES_DIR / "PYTHON_ANALYSIS.md").write_text(findings)
print(f"\nFindings written to {NOTES_DIR / 'PYTHON_ANALYSIS.md'}")
