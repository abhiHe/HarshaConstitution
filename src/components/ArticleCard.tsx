import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BookOpen, Eye } from 'lucide-react';
import { Article } from '@/types/constitution';
import { useNavigate } from 'react-router-dom';

interface ArticleCardProps {
  article: Article;
}

export const ArticleCard = ({ article }: ArticleCardProps) => {
  const navigate = useNavigate();
  
  const getArticleCategory = (articleNum: number) => {
    if (articleNum === 0) return { name: 'Preamble', color: 'constitution-saffron' };
    if (articleNum >= 1 && articleNum <= 4) return { name: 'Union & Territory', color: 'constitution-navy' };
    if (articleNum >= 5 && articleNum <= 11) return { name: 'Citizenship', color: 'constitution-green' };
    if (articleNum >= 12 && articleNum <= 35) return { name: 'Fundamental Rights', color: 'constitution-saffron' };
    if (articleNum >= 36 && articleNum <= 51) return { name: 'Directive Principles', color: 'accent' };
    if (articleNum >= 52 && articleNum <= 78) return { name: 'Union Executive', color: 'constitution-navy' };
    if (articleNum >= 79 && articleNum <= 123) return { name: 'Parliament', color: 'constitution-green' };
    if (articleNum >= 324 && articleNum <= 329) return { name: 'Elections', color: 'constitution-saffron' };
    if (articleNum >= 352 && articleNum <= 360) return { name: 'Emergency', color: 'destructive' };
    if (articleNum === 368) return { name: 'Amendment', color: 'constitution-navy' };
    return { name: 'Other Provisions', color: 'muted' };
  };

  const category = getArticleCategory(article.article);
  
  const truncateDescription = (text: string, maxLength: number = 200) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const handleReadMore = () => {
    navigate(`/article/${article.article}`);
  };

  return (
    <Card className="constitution-card article-hover h-full">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge 
                variant="secondary" 
                className="text-xs font-medium px-2 py-1"
              >
                Article {article.article}
              </Badge>
              <Badge 
                variant="outline" 
                className="text-xs px-2 py-1 border-current"
                style={{ color: `hsl(var(--${category.color}))` }}
              >
                {category.name}
              </Badge>
            </div>
            <CardTitle className="text-lg font-semibold text-primary leading-tight">
              {article.title}
            </CardTitle>
          </div>
          <BookOpen className="h-5 w-5 text-constitution-saffron flex-shrink-0 mt-1" />
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="constitution-text text-sm mb-4 leading-relaxed">
          {truncateDescription(article.description)}
        </p>
        
        <Button 
          onClick={handleReadMore}
          variant="outline" 
          size="sm" 
          className="w-full font-medium hover:bg-constitution-saffron hover:text-white hover:border-constitution-saffron transition-colors"
        >
          <Eye className="h-4 w-4 mr-2" />
          Read Full Article
        </Button>
      </CardContent>
    </Card>
  );
};