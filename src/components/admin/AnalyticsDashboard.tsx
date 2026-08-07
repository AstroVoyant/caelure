import { BarChart3, TrendingUp, MousePointerClick, Loader2 } from 'lucide-react';

interface LinkAnalytics {
  link_id: string;
  platform: string;
  label: string;
  total_clicks: number;
  clicks_today: number;
  clicks_this_week: number;
}

interface AnalyticsDashboardProps {
  analytics: LinkAnalytics[];
  totalClicks: number;
  loading: boolean;
}

const AnalyticsDashboard = ({ analytics, totalClicks, loading }: AnalyticsDashboardProps) => {
  if (loading) {
    return (
      <div className="glass-card p-8 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const todayClicks = analytics.reduce((sum, a) => sum + a.clicks_today, 0);
  const weekClicks = analytics.reduce((sum, a) => sum + a.clicks_this_week, 0);

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <MousePointerClick className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Clicks</p>
              <p className="text-2xl font-display font-bold text-foreground">{totalClicks}</p>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Today</p>
              <p className="text-2xl font-display font-bold text-foreground">{todayClicks}</p>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">This Week</p>
              <p className="text-2xl font-display font-bold text-foreground">{weekClicks}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Per-link analytics */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-display font-semibold text-foreground mb-4">Link Performance</h3>
        
        {analytics.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">
            No analytics data yet. Add some links and share your page!
          </p>
        ) : (
          <div className="space-y-4">
            {analytics.map((item) => {
              const percentage = totalClicks > 0 ? (item.total_clicks / totalClicks) * 100 : 0;
              
              return (
                <div key={item.link_id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground capitalize">{item.platform}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-display font-bold text-foreground">{item.total_clicks}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.clicks_today} today
                      </p>
                    </div>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary text-primary-foreground transition-all duration-500"
                      style={{ width: `${Math.max(percentage, 2)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
