import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ForumCategories = () => {
  const categories = [
    {
      id: 1,
      name: 'Investment Strategies',
      description: 'Discuss various investment approaches, portfolio allocation, and strategy optimization',
      icon: 'TrendingUp',
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
      posts: 234,
      members: 1520,
      lastActivity: '2 hours ago',
      trending: true
    },
    {
      id: 2,
      name: 'Market Analysis',
      description: 'Share market insights, economic indicators, and sector analysis',
      icon: 'BarChart3',
      iconBg: 'bg-secondary/10',
      iconColor: 'text-secondary',
      posts: 189,
      members: 980,
      lastActivity: '1 hour ago',
      trending: false
    },
    {
      id: 3,
      name: 'Retirement Planning',
      description: 'Planning for retirement, 401k strategies, and long-term wealth building',
      icon: 'DollarSign',
      iconBg: 'bg-accent/10',
      iconColor: 'text-accent',
      posts: 156,
      members: 745,
      lastActivity: '3 hours ago',
      trending: false
    },
    {
      id: 4,
      name: 'Tax Optimization',
      description: 'Tax-efficient investing, deductions, and financial planning strategies',
      icon: 'Calculator',
      iconBg: 'bg-success/10',
      iconColor: 'text-success',
      posts: 98,
      members: 432,
      lastActivity: '5 hours ago',
      trending: false
    },
    {
      id: 5,
      name: 'Alternative Investments',
      description: 'REITs, commodities, crypto, and other non-traditional investment options',
      icon: 'Layers',
      iconBg: 'bg-warning/10',
      iconColor: 'text-warning',
      posts: 76,
      members: 324,
      lastActivity: '4 hours ago',
      trending: true
    },
    {
      id: 6,
      name: 'Beginner Questions',
      description: 'Safe space for new investors to ask questions and learn the basics',
      icon: 'Info',
      iconBg: 'bg-info/10',
      iconColor: 'text-info',
      posts: 145,
      members: 892,
      lastActivity: '30 minutes ago',
      trending: false
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-display font-bold text-foreground mb-2">
          Discussion Categories
        </h3>
        <p className="text-muted-foreground">
          Choose a category that matches your interests and start engaging with the community
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories?.map((category) => (
          <div 
            key={category?.id} 
            className="bg-card rounded-xl border border-border p-6 brand-shadow-subtle hover:brand-shadow-elevated brand-transition cursor-pointer group"
          >
            <div className="flex items-start space-x-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${category?.iconBg} group-hover:scale-110 brand-transition`}>
                <Icon name={category?.icon} size={24} className={category?.iconColor} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <h4 className="font-semibold text-foreground group-hover:text-primary brand-transition">
                    {category?.name}
                  </h4>
                  {category?.trending && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-destructive/10 text-destructive">
                      <Icon name="Flame" size={12} className="mr-1" />
                      Trending
                    </span>
                  )}
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {category?.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Icon name="MessageSquare" size={14} />
                      <span>{category?.posts} posts</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Users" size={14} />
                      <span>{category?.members} members</span>
                    </div>
                  </div>
                  
                  <span className="text-xs text-muted-foreground">
                    {category?.lastActivity}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                iconName="ArrowRight"
                iconPosition="right"
                className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary brand-transition"
              >
                Join Discussion
              </Button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center pt-8">
        <Button
          variant="default"
          size="lg"
          iconName="Plus"
          iconPosition="left"
        >
          Suggest New Category
        </Button>
      </div>
    </div>
  );
};

export default ForumCategories;