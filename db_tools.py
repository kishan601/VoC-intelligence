import sqlite3
import datetime
import os

DB_NAME = "reviews_data.db"

def init_db():
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    
    # Create reviews table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS reviews (
        id TEXT PRIMARY KEY,
        product_id TEXT,
        rating INTEGER,
        title TEXT,
        text TEXT,
        date TEXT,
        sentiment TEXT,
        themes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    ''')
    
    conn.commit()
    conn.close()

def insert_reviews(reviews):
    """
    Insert new reviews. Returns the number of new reviews inserted.
    """
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    new_reviews_count = 0
    
    for review in reviews:
        try:
            cursor.execute('''
            INSERT INTO reviews (id, product_id, rating, title, text, date)
            VALUES (?, ?, ?, ?, ?, ?)
            ''', (review['id'], review['product_id'], review['rating'], review['title'], review['text'], review['date']))
            new_reviews_count += 1
        except sqlite3.IntegrityError:
            # Review already exists
            pass
            
    conn.commit()
    conn.close()
    return new_reviews_count

def update_review_analysis(review_id, sentiment, themes):
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    cursor.execute('''
    UPDATE reviews
    SET sentiment = ?, themes = ?
    WHERE id = ?
    ''', (sentiment, ",".join(themes), review_id))
    conn.commit()
    conn.close()

def get_unprocessed_reviews():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    cursor.execute('''
    SELECT * FROM reviews
    WHERE sentiment IS NULL OR themes IS NULL
    ''')
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]

def get_all_reviews():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM reviews')
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]

def get_recent_reviews(days=7):
    date_threshold = (datetime.datetime.now() - datetime.timedelta(days=days)).strftime('%Y-%m-%d')
    
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    cursor.execute('''
    SELECT * FROM reviews
    WHERE created_at >= ?
    ''', (date_threshold,))
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]
