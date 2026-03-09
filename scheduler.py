import schedule
import time
import logging
from main import run_ingestion_pipeline, run_analysis_pipeline

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

def weekly_job():
    logger.info("Running weekly VoC pipeline...")
    try:
        run_ingestion_pipeline()
        run_analysis_pipeline()
        logger.info("Weekly pipeline complete.")
    except Exception as e:
        logger.error(f"Error during weekly pipeline execution: {e}")

# Schedule the job every week (e.g., Monday at 08:00)
schedule.every().monday.at("08:00").do(weekly_job)

if __name__ == "__main__":
    logger.info("Scheduler started. Waiting for next run...")
    # Run once initially for demonstration
    weekly_job()
    while True:
        schedule.run_pending()
        time.sleep(60)
