import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Share2, BookmarkPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useConstitutionData } from '@/hooks/useConstitutionData';
import { toast } from '@/hooks/use-toast';

export const ArticleView = () => {
  const { articleNumber } = useParams<{ articleNumber: string }>();
  const navigate = useNavigate();
  const { getArticleByNumber } = useConstitutionData();
  
  const article = articleNumber ? getArticleByNumber(parseInt(articleNumber)) : null;

  if (!article) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 p-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center py-16">
            <h1 className="text-2xl font-semibold text-primary mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-6">
              The article you're looking for doesn't exist or has been removed.
            </p>
            <Button onClick={() => navigate('/')} className="bg-constitution-saffron hover:bg-constitution-saffron/90">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Search
            </Button>
          </div>
        </div>
      </div>
    );
  }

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

  const formatDescription = (text: string) => {
    return text.split('\n').map((paragraph, index) => (
      <p key={index} className="mb-4 last:mb-0 constitution-text leading-relaxed">
        {paragraph.trim()}
      </p>
    ));
  };

  const handleShare = async () => {
    const shareData = {
      title: `Article ${article.article}: ${article.title}`,
      text: `Learn about ${article.title} from the Constitution of India`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // Fallback to clipboard
        navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Link copied!",
          description: "Article link has been copied to clipboard"
        });
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "Article link has been copied to clipboard"
      });
    }
  };

  const handleBookmark = () => {
    toast({
      title: "Bookmarked!",
      description: `Article ${article.article} has been saved to your reading list`
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      <div className="container mx-auto max-w-4xl p-4">
        {/* Header */}
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-4 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Search
          </Button>
        </div>

        {/* Article Card */}
        <Card className="constitution-card">
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <Badge 
                    variant="secondary" 
                    className="text-sm font-medium px-3 py-1"
                  >
                    Article {article.article}
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className="text-sm px-3 py-1 border-current"
                    style={{ color: `hsl(var(--${category.color}))` }}
                  >
                    {category.name}
                  </Badge>
                </div>
                <CardTitle className="text-2xl md:text-3xl font-bold text-primary leading-tight">
                  {article.title}
                </CardTitle>
              </div>
              <BookOpen className="h-8 w-8 text-constitution-saffron flex-shrink-0 mt-2" />
            </div>
            
            <Separator className="mt-4" />
            
            <div className="flex gap-2 pt-4">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleShare}
                className="flex-1 sm:flex-none"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleBookmark}
                className="flex-1 sm:flex-none"
              >
                <BookmarkPlus className="h-4 w-4 mr-2" />
                Bookmark
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="prose prose-lg max-w-none">
            <div className="text-base md:text-lg space-y-4">
              {formatDescription(article.description)}
            </div>
          </CardContent>
        </Card>

        {/* Navigation Footer */}
        <div className="mt-8 flex justify-center">
          <Button 
            onClick={() => navigate('/')}
            className="bg-constitution-saffron hover:bg-constitution-saffron/90 text-white px-8"
          >
            Explore More Articles
          </Button>
        </div>
      </div>
    </div>
  );
};