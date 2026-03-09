# Autonomous Voice of Customer (VoC) Intelligence Agent

An autonomous AI agent that scrapes, processes, and analyzes public e-commerce reviews to generate actionable insights for cross-functional teams.

## Tech Stack
- **Language:** Python 3
- **Database:** SQLite
- **LLM API:** OpenClaw/ClawdBot (or any standard LLM API)
- **Scraping:** BeautifulSoup4

## Setup
1. Ensure you have Python installed.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Set your environment variables (if applicable to your LLM choice):
   ```bash
   export LLM_API_KEY="your-api-key"
   ```

## Usage
### Run the Agent manually
```bash
python main.py
```

### Scheduler Configuration
The agent is designed to run on a weekly schedule. You can run the background scheduler using:
```bash
python scheduler.py
```
*(Alternatively, configure a cron job to execute `main.py` weekly).*

## Deliverables Included
- **Agent Code Repository:** `main.py`, `agent.py`, `scraper_tools.py`, `db_tools.py`, `scheduler.py`
- **Identity:** `SOUL.md`
- **Output Data:** A SQLite database (`reviews_data.db`) managed natively by the agent.
- **Reports:** Generates `Global_Action_Items.md` and `Weekly_Delta_Report.md`.
