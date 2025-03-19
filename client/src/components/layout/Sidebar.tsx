import { useEffect, useState } from "react";
import { useUser } from "@/context/UserContext";
import { HealthCategory, HealthInsight } from "@/types";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { LucideIcon, User, Heart, MessageSquare, Zap, Clipboard, Info, AlertTriangle } from "lucide-react";
import { DEFAULT_HEALTH_CATEGORIES, DEFAULT_HEALTH_INSIGHTS } from "@/lib/constants";
import { formatDistanceToNow } from "date-fns";

// Helper function to get icon component
const getIconComponent = (iconName: string): LucideIcon => {
  switch (iconName) {
    case 'user': return User;
    case 'heart': return Heart;
    case 'message-square': return MessageSquare;
    case 'zap': return Zap;
    case 'clipboard': return Clipboard;
    default: return User;
  }
};

export default function Sidebar() {
  const { user } = useUser();
  const [activeCategory, setActiveCategory] = useState<number>(1); // Default to General Health
  const [categories, setCategories] = useState<HealthCategory[]>(DEFAULT_HEALTH_CATEGORIES);
  const [insights, setInsights] = useState<HealthInsight[]>(DEFAULT_HEALTH_INSIGHTS);

  // Add fetch logic for categories and insights if needed
  useEffect(() => {
    // In a real app, you would fetch these from the API
    // For now, we'll use the default data
  }, [user]);

  if (!user) return null;

  return (
    <aside className="w-full md:w-64 flex-shrink-0">
      {/* User Profile Card */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex items-center mb-4">
          <Avatar className="h-12 w-12 border-2 border-primary">
            <AvatarImage src={user.profileImage} alt={user.displayName} />
            <AvatarFallback>{user.displayName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="ml-3">
            <h2 className="text-lg font-semibold">{user.displayName}</h2>
            <p className="text-sm text-neutral-dark">Age: {user.age}</p>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm font-medium">Profile Completion</span>
            <span className="text-sm text-primary">{user.profileCompletion}%</span>
          </div>
          <Progress value={user.profileCompletion} className="h-2.5 bg-neutral-light" />
        </div>
      </div>
      
      {/* Health Categories */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <h3 className="font-semibold text-md mb-3">Health Categories</h3>
        <nav className="space-y-1">
          {categories.map((category) => {
            const Icon = getIconComponent(category.icon);
            return (
              <a 
                key={category.id}
                href="#" 
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                  activeCategory === category.id 
                    ? "bg-primary bg-opacity-10 text-primary" 
                    : "text-neutral-darkest hover:bg-neutral-lightest"
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveCategory(category.id);
                }}
              >
                <Icon className={`mr-3 h-5 w-5 ${activeCategory === category.id ? "" : "text-neutral-dark"}`} />
                {category.name}
              </a>
            );
          })}
        </nav>
      </div>
      
      {/* Recent Insights */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h3 className="font-semibold text-md mb-3">Recent Insights</h3>
        <div className="space-y-3">
          {insights.map((insight) => (
            <div key={insight.id} className="p-3 bg-neutral-lightest rounded-md">
              <div className="flex items-start">
                {insight.type === "info" ? (
                  <Info className="h-5 w-5 text-secondary mt-0.5" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                )}
                <div className="ml-2">
                  <p className="text-sm font-medium">{insight.message}</p>
                  <span className="text-xs text-neutral-dark">
                    {formatDistanceToNow(new Date(insight.createdAt), { addSuffix: true })}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <a href="#" className="mt-3 block text-sm text-center text-primary font-medium">View all insights</a>
      </div>
    </aside>
  );
}
