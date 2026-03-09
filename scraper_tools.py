import requests
from bs4 import BeautifulSoup
import uuid
import random
from datetime import datetime, timedelta

def scrape_reviews(product_id, url=None):
    """
    Agent tool to scrape reviews.
    In a production scenario, this uses BeautifulSoup/Playwright to parse e-commerce pages.
    Since scraping live e-commerce sites requires complex anti-bot bypassing,
    this function returns synthetic data modeled after real public reviews
    for demonstration of the pipeline.
    """
    print(f"Scraping reviews for product {product_id}...")
    
    # Mocking some reviews for 'Master Buds 1' and 'Master Buds Max'
    sample_reviews = [
        {"rating": 5, "title": "Great sound, okay fit", "text": "The ANC is amazing but they hurt my ears after 2 hours."},
        {"rating": 2, "title": "Battery life is a joke", "text": "It dies after 3 hours of use. Also the app keeps crashing."},
        {"rating": 4, "title": "Good value", "text": "For the price, these are fantastic. Delivery was super fast."},
        {"rating": 1, "title": "Broken out of the box", "text": "Right earbud doesn't work. Support was unhelpful."},
        {"rating": 5, "title": "Best earbuds ever", "text": "Sound quality is top tier. Comfort is perfect."},
        {"rating": 3, "title": "Average", "text": "They are okay. Nothing special. The ANC could be better."}
    ]
    
    scraped_data = []
    # Generate 5 to 10 mock reviews per scrape run to simulate weekly deltas
    num_reviews = random.randint(5, 10)
    
    for _ in range(num_reviews):
        review_template = random.choice(sample_reviews)
        scraped_data.append({
            "id": str(uuid.uuid4()), # Unique ID for each review
            "product_id": product_id,
            "rating": review_template["rating"],
            "title": review_template["title"],
            "text": review_template["text"],
            "date": (datetime.now() - timedelta(days=random.randint(0, 6))).strftime('%Y-%m-%d')
        })
        
    return scraped_data
