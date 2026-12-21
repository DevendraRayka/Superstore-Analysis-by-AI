"""Import cleaned Superstore CSV into SQLite using three-table schema."""
import sqlite3
import pandas as pd
from pathlib import Path

BASE = Path(__file__).parent.parent
CSV = BASE / "data" / "cleaned" / "Superstore_cleaned.csv"
DB = BASE / "superstore.sqlite"


def import_to_sqlite(csv_path=CSV, db_path=DB):
    df = pd.read_csv(csv_path)

    # Build orders table (one row per unique order_id)
    orders = (
        df.groupby("order_id")
        .agg(
            order_date=("order_date", "min"),
            ship_date=("ship_date", "min"),
            ship_mode=("ship_mode", "first"),
            customer_id=("customer_id", "first"),
            customer_name=("customer_name", "first"),
            segment=("segment", "first"),
            country=("country", "first"),
            city=("city", "first"),
            state=("state", "first"),
            postal_code=("postal_code", "first"),
            region=("region", "first"),
        )
        .reset_index()
    )

    # Build products table (one row per unique product_id)
    products = (
        df.groupby("product_id")
        .agg(
            category=("category", "first"),
            sub_category=("sub-category", "first"),
            product_name=("product_name", "first"),
        )
        .reset_index()
    )

    # Build sales table
    sales = df[["order_id", "product_id", "sales", "quantity", "discount", "profit"]].copy()
    sales.insert(0, "row_id", range(1, len(sales) + 1))

    conn = sqlite3.connect(db_path)
    cur = conn.cursor()

    with open(BASE / "sql" / "schema.sql") as f:
        cur.executescript(f.read())

    orders.to_sql("orders", conn, if_exists="replace", index=False)
    products.to_sql("products", conn, if_exists="replace", index=False)
    sales.to_sql("sales", conn, if_exists="replace", index=False)

    print(f"Imported {len(orders)} orders, {len(products)} products, {len(sales)} sales rows to {db_path.name}")
    conn.close()


if __name__ == "__main__":
    import_to_sqlite()
