import pandas as pd

def clean_sales_data(raw_path, csv_path, excel_path):
    """Clean Superstore sales data and export to CSV and Excel."""
    # Load data
    df = pd.read_csv(raw_path)

    # Rename columns to lowercase with underscore
    df.columns = df.columns.str.lower().str.replace(' ', '_')

    df['order_date'] = pd.to_datetime(df['order_date'], dayfirst=True)
    df['ship_date'] = pd.to_datetime(df['ship_date'], dayfirst=True)

    # Remove Row ID column (redundant with Order ID)
    df = df.drop(columns=['row_id'])

    # Create processed outputs
    df.to_csv(csv_path, index=False)
    df.to_excel(excel_path, index=False)

    print(f"Cleaning complete: {len(df)} rows exported to {csv_path} and {excel_path}")

if __name__ == '__main__':
    clean_sales_data(
        'data/raw/Superstore sales dataset (1).csv',
        'data/cleaned/Superstore_cleaned.csv',
        'excel/Superstore_Analysis.xlsx'
    )
