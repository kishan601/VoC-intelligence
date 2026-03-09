from scraper_tools import scrape_reviews
import db_tools
from agent import VoCAgent
import json

def run_ingestion_pipeline():
    print("Starting Autonomous VoC Ingestion Pipeline...")
    
    # 1. Initialize Database
    db_tools.init_db()
    
    # 2. Scrape New Reviews (Requirement 1.1, 1.3)
    products = ["Master Buds 1", "Master Buds Max"]
    all_new_reviews = []
    
    for prod in products:
        new_reviews = scrape_reviews(product_id=prod)
        all_new_reviews.extend(new_reviews)
        
    # 3. Store in DB (Requirement 1.4)
    inserted_count = db_tools.insert_reviews(all_new_reviews)
    print(f"Ingested {inserted_count} new reviews.")
    
    # Log Delta sample
    if inserted_count > 0:
        with open("weekly_delta_sample.json", "w") as f:
            sample = all_new_reviews[:5]
            json.dump(sample, f, indent=2)
        print("Delta proof saved to weekly_delta_sample.json")
    
    return inserted_count

def run_analysis_pipeline():
    print("Starting Analysis Pipeline...")
    agent = VoCAgent()
    
    # 1. Process new/unprocessed reviews (Requirement 2.1, 2.2, 2.3)
    unprocessed = db_tools.get_unprocessed_reviews()
    for review in unprocessed:
        analysis = agent.analyze_review(review['text'], review['title'])
        db_tools.update_review_analysis(review['id'], analysis['sentiment'], analysis['themes'])
    print(f"Analyzed {len(unprocessed)} new reviews.")
    
    # 2. Generate Reports (Requirement 3.1, 3.2)
    all_reviews = db_tools.get_all_reviews()
    global_report = agent.generate_report(all_reviews, report_type="Global")
    with open("Global_Action_Items.md", "w") as f:
        f.write(global_report)
        
    recent_reviews = db_tools.get_recent_reviews(days=7)
    weekly_report = agent.generate_report(recent_reviews, report_type="Weekly Delta")
    with open("Weekly_Delta_Report.md", "w") as f:
        f.write(weekly_report)
        
    print("Generated Action Item Reports (Global and Weekly).")

if __name__ == "__main__":
    run_ingestion_pipeline()
    run_analysis_pipeline()
    
    # Conversational test
    agent = VoCAgent()
    ans = agent.answer_query("What does Product B do better than Product A on comfort and ANC?", db_tools.get_all_reviews())
    print("\nConversational Agent Response:", ans)
