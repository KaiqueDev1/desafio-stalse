import pandas as pd
import json
from pathlib import Path


BASE_DIR = Path(__file__).resolve().parent.parent

RAW_PATH = BASE_DIR / 'data/raw'
PROCESSED_PATH = BASE_DIR / 'data/processed'

df_review = pd.read_csv(RAW_PATH / 'olist_order_reviews_dataset.csv')
df_orders = pd.read_csv(RAW_PATH / 'olist_orders_dataset.csv')
df_customers = pd.read_csv(RAW_PATH / 'olist_customers_dataset.csv')

df = df_review.merge(df_orders, on='order_id').merge(df_customers, on='customer_id')

df['review_creation_date'] = pd.to_datetime(df['review_creation_date'])
df['date_str'] = df['review_creation_date'].dt.strftime('%Y-%m-%d')

ticket_por_dia = (
    df.groupby('date_str')
        .size()
        .tail(30)
        .to_dict()
)

distribuicao_scores = df['review_score'].value_counts().to_dict()

top_estados = df['customer_state'].value_counts().head(5).to_dict()

metrics = {
    "total_tickets_analisados": int(len(df)),
    "tickets_por_dia": ticket_por_dia,
    "distribuicao_scores": distribuicao_scores,
    "top_estados": top_estados
}

PROCESSED_PATH.mkdir(parents=True, exist_ok=True)
with open(PROCESSED_PATH / 'metrics.json', 'w', encoding='utf-8') as f:
    json.dump(metrics, f, indent=4, ensure_ascii=False)

print("ETL Executado e metrics.json gerado.")