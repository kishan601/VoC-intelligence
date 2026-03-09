import { Layout } from "@/components/Layout";
import { useReviews } from "@/hooks/use-voc";
import { Badge, SentimentBadge } from "@/components/ReviewBadge";
import { Search, Star, MessageSquareX } from "lucide-react";
import { useState } from "react";

export default function Reviews() {
  const { data: reviews, isLoading, isError } = useReviews();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredReviews = reviews?.filter(review => {
    const searchLower = searchTerm.toLowerCase();
    return (
      review.title?.toLowerCase().includes(searchLower) ||
      review.text?.toLowerCase().includes(searchLower) ||
      review.product_id?.toLowerCase().includes(searchLower) ||
      review.themes?.toLowerCase().includes(searchLower)
    );
  }) || [];

  return (
    <Layout>
      {/* Header */}
      <header className="bg-card/50 backdrop-blur-xl border-b border-border sticky top-0 z-10 p-6">
        <h1 className="text-2xl font-bold text-foreground">Review Data</h1>
        <p className="text-muted-foreground mt-1 text-sm">Raw public feedback processed by the agent.</p>
        
        <div className="mt-6 relative max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-muted-foreground" />
          </div>
          <input
            type="text"
            className="
              block w-full pl-10 pr-3 py-2.5 border-2 border-border rounded-xl
              leading-5 bg-card text-foreground placeholder-muted-foreground
              focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10
              transition-all duration-200 sm:text-sm
            "
            placeholder="Search reviews, products, themes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      {/* Content */}
      <div className="p-6 md:p-8 flex-1 overflow-hidden flex flex-col">
        <div className="bg-card border border-border/60 shadow-sm rounded-2xl overflow-hidden flex-1 flex flex-col animate-in-stagger">
          <div className="overflow-x-auto flex-1">
            <table className="min-w-full divide-y divide-border/60">
              <thead className="bg-muted/50 sticky top-0 z-10 backdrop-blur-sm">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Product</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Rating</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Review</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Sentiment</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Themes</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-card divide-y divide-border/40">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                      <div className="flex flex-col items-center justify-center space-y-3">
                         <div className="w-8 h-8 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>
                         <span>Loading review data...</span>
                      </div>
                    </td>
                  </tr>
                ) : isError ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-red-500 font-medium">
                      Failed to load reviews. Please try again later.
                    </td>
                  </tr>
                ) : filteredReviews.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-16 text-center text-muted-foreground">
                      <div className="flex flex-col items-center justify-center space-y-2">
                        <MessageSquareX className="w-12 h-12 text-border" />
                        <span className="text-lg font-medium text-foreground">No reviews found</span>
                        <span>Try adjusting your search or running the agent pipeline.</span>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredReviews.map((review, idx) => (
                    <tr 
                      key={review.id || idx} 
                      className="hover:bg-muted/30 transition-colors duration-150"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">
                        {review.product_id || "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        <div className="flex items-center">
                          <span className="font-semibold mr-1">{review.rating}</span>
                          <Star className={`w-4 h-4 ${(review.rating || 0) >= 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`} />
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-bold text-foreground mb-1 line-clamp-1">{review.title}</div>
                        <div className="text-sm text-muted-foreground line-clamp-2 max-w-md" title={review.text || ""}>
                          {review.text}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <SentimentBadge sentiment={review.sentiment} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {review.themes ? review.themes.split(",").map((theme) => (
                            <Badge key={theme} variant="theme">{theme.trim()}</Badge>
                          )) : <span className="text-xs text-muted-foreground">-</span>}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                        {review.date || "-"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          
          {!isLoading && !isError && filteredReviews.length > 0 && (
            <div className="bg-muted/30 px-6 py-3 border-t border-border/60 text-xs font-medium text-muted-foreground text-right">
              Showing {filteredReviews.length} records
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
