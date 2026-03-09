import { useState } from "react";
import { Layout } from "@/components/Layout";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { TerminalDialog } from "@/components/TerminalDialog";
import { useReports, useRunAgent } from "@/hooks/use-voc";
import { Bot, RefreshCw, AlertCircle, LayoutDashboard, Activity } from "lucide-react";

export default function Dashboard() {
  const { data: reports, isLoading, isError, error } = useReports();
  const runAgentMutation = useRunAgent();
  
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState("");

  const handleRunAgent = async () => {
    setIsTerminalOpen(true);
    setTerminalOutput("> Starting Autonomous VoC Pipeline...\n> Initializing agents...\n");
    
    try {
      const result = await runAgentMutation.mutateAsync();
      setTerminalOutput((prev) => prev + "\n" + result.output + "\n\n> " + result.message);
    } catch (err: any) {
      setTerminalOutput((prev) => prev + "\n\n[ERROR] Pipeline failed:\n" + err.message);
    }
  };

  return (
    <Layout>
      {/* Header */}
      <header className="bg-card/50 backdrop-blur-xl border-b border-border sticky top-0 z-10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Intelligence Reports</h1>
          <p className="text-muted-foreground mt-1 text-sm">Actionable insights generated from customer feedback.</p>
        </div>
        
        <button
          onClick={handleRunAgent}
          disabled={runAgentMutation.isPending}
          className="
            flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm
            bg-gradient-to-r from-primary to-blue-600 text-primary-foreground
            shadow-lg shadow-primary/25 border border-primary/20
            hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5
            active:translate-y-0 active:shadow-md
            disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none
            transition-all duration-200
          "
        >
          {runAgentMutation.isPending ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <Bot className="w-4 h-4" />
          )}
          {runAgentMutation.isPending ? "Pipeline Running..." : "Run Agent Pipeline"}
        </button>
      </header>

      {/* Content */}
      <div className="p-6 md:p-8 flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64 space-y-4 animate-in-stagger">
            <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>
            <p className="text-muted-foreground font-medium">Loading intelligence reports...</p>
          </div>
        ) : isError ? (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex items-start gap-4 animate-in-stagger">
            <AlertCircle className="w-6 h-6 text-red-600 shrink-0" />
            <div>
              <h3 className="text-red-800 font-semibold text-lg">Failed to load reports</h3>
              <p className="text-red-600 mt-1">{error?.message}</p>
            </div>
          </div>
        ) : !reports ? (
           <div className="text-center py-20 text-muted-foreground animate-in-stagger">
             No reports generated yet. Run the agent to analyze feedback.
           </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            
            {/* Global Report */}
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border/60 animate-in-stagger delay-100 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <LayoutDashboard className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">Global Action Items</h2>
                  <p className="text-sm text-muted-foreground">Comprehensive historical analysis</p>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto pr-2">
                <MarkdownRenderer content={reports.globalReport} />
              </div>
            </div>

            {/* Weekly Report */}
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border/60 animate-in-stagger delay-200 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">Weekly Delta Report</h2>
                  <p className="text-sm text-muted-foreground">Insights from recent reviews</p>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto pr-2">
                <MarkdownRenderer content={reports.weeklyReport} />
              </div>
            </div>

          </div>
        )}
      </div>

      <TerminalDialog 
        isOpen={isTerminalOpen} 
        onClose={() => setIsTerminalOpen(false)}
        output={terminalOutput}
        isRunning={runAgentMutation.isPending}
      />
    </Layout>
  );
}
