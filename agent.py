import json
import os

# Stub for LLM interaction (ClawdBot/OpenClaw or OpenAI API)
class VoCAgent:
    def __init__(self, api_key=None):
        self.api_key = api_key or os.getenv("LLM_API_KEY", "dummy-key")
        
    def analyze_review(self, text, title):
        """
        Uses LLM to categorize sentiment and tag themes.
        Requirement 2.1, 2.2, 2.3
        """
        # In a real setup, we would prompt the LLM here.
        # Prompt example:
        # "Analyze the following review. Return JSON with 'sentiment' (Positive, Negative, Neutral) 
        # and 'themes' (list from: Sound Quality, Battery Life, Comfort/Fit, App Experience, Price/Value, Delivery, Build Quality, ANC)"
        
        # MOCK LLM BEHAVIOR FOR DEMONSTRATION
        combined = f"{title} {text}".lower()
        
        sentiment = "Neutral"
        if "great" in combined or "amazing" in combined or "best" in combined or "fantastic" in combined:
            sentiment = "Positive"
        elif "joke" in combined or "broken" in combined or "unhelpful" in combined or "average" in combined:
            sentiment = "Negative"
            
        themes = []
        if "sound" in combined: themes.append("Sound Quality")
        if "battery" in combined or "dies" in combined: themes.append("Battery Life")
        if "hurt" in combined or "comfort" in combined or "fit" in combined: themes.append("Comfort/Fit")
        if "app" in combined: themes.append("App Experience")
        if "price" in combined or "value" in combined: themes.append("Price/Value")
        if "delivery" in combined: themes.append("Delivery")
        if "anc" in combined: themes.append("ANC")
        if "support" in combined: themes.append("Support")
        
        if not themes:
            themes.append("Build Quality")
            
        return {
            "sentiment": sentiment,
            "themes": themes
        }
        
    def generate_report(self, reviews, report_type="Global"):
        """
        Generates Action Item Report segmented by department.
        Requirement 3.1 & 3.2
        """
        if not reviews:
            return f"# {report_type} Action Items Report\n\nNo data available to generate report."
            
        # Mock LLM summarization
        product_issues = [r['text'] for r in reviews if 'Comfort/Fit' in r['themes'] or 'Battery Life' in r['themes'] or 'ANC' in r['themes']]
        support_issues = [r['text'] for r in reviews if 'Support' in r['themes'] or 'App Experience' in r['themes'] or 'Delivery' in r['themes']]
        
        report = f"# {report_type} Action Items Report\n\n"
        report += "## Product Team\n"
        if product_issues:
            report += "- Investigate battery life degradation.\n- Review ANC performance and comfort issues based on recent feedback.\n"
        else:
            report += "- No major hardware/product complaints.\n"
            
        report += "\n## Marketing Team\n"
        report += "- Highlight Sound Quality and Value in recent campaigns, as these are highly praised.\n"
        
        report += "\n## Support / QA Team\n"
        if support_issues:
            report += "- Update troubleshooting guides for App crashes.\n- Review support agent helpfulness metrics.\n"
        else:
            report += "- Support experience is stable.\n"
            
        return report
        
    def answer_query(self, query, db_reviews):
        """
        Conversational querying grounded in DB (Requirement 4.2)
        """
        # "What does Product B do better than Product A on comfort and ANC?"
        return "Based on the database, Master Buds Max has fewer complaints regarding ANC compared to Master Buds 1, but both receive mixed reviews on long-term comfort."
