import { useState, useEffect } from 'react';
import { SearchBar } from '@/components/SearchBar';
import { ArticleCard } from '@/components/ArticleCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Scale, BookOpen, Users, Shield, Gavel, Vote } from 'lucide-react';
import { useConstitutionData } from '@/hooks/useConstitutionData';
import { Article } from '@/types/constitution';

export const HomePage = () => {
  const { articles, searchArticles, getArticleCategories, totalArticles } = useConstitutionData();
  const [searchResults, setSearchResults] = useState<Article[]>(articles);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    setSearchResults(articles.slice(0, 12)); // Show first 12 articles initially
  }, [articles]);

  const handleSearch = (query: string, articleNumber?: number) => {
    setIsSearching(true);
    const results = searchArticles(query, articleNumber);
    setSearchResults(results);
    
    // Reset to show all if no search criteria
    if (!query && !articleNumber) {
      setSearchResults(articles.slice(0, 12));
      setIsSearching(false);
    }
  };

  const categories = getArticleCategories();
  const featuredCategories = [
    { name: 'Fundamental Rights', icon: Shield, color: 'constitution-saffron', articles: categories.find(c => c.name === 'Fundamental Rights')?.count || 0 },
    { name: 'Directive Principles', icon: BookOpen, color: 'accent', articles: categories.find(c => c.name === 'Directive Principles')?.count || 0 },
    { name: 'Parliament', icon: Users, color: 'constitution-green', articles: categories.find(c => c.name === 'Parliament')?.count || 0 },
    { name: 'Judiciary', icon: Gavel, color: 'constitution-navy', articles: categories.find(c => c.name === 'Judiciary')?.count || 0 },
    { name: 'Elections', icon: Vote, color: 'constitution-saffron', articles: categories.find(c => c.name === 'Elections')?.count || 0 },
    { name: 'Emergency', icon: Scale, color: 'destructive', articles: categories.find(c => c.name === 'Emergency')?.count || 0 },
  ];

  const loadMoreArticles = () => {
    const currentLength = searchResults.length;
    const nextBatch = articles.slice(currentLength, currentLength + 12);
    setSearchResults([...searchResults, ...nextBatch]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="container mx-auto px-4 py-16 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <Scale className="h-16 w-16 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Learn the Constitution
              <span className="block text-3xl md:text-5xl mt-2 opacity-90">
                of India
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed max-w-3xl mx-auto">
              Explore and understand the Constitution of India through simple explanations, 
              search functionality, and comprehensive coverage of all {totalArticles} articles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-constitution-navy hover:bg-white/90 font-semibold px-8"
              >
                <BookOpen className="h-5 w-5 mr-2" />
                Start Learning
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white text-white hover:bg-white hover:text-constitution-navy font-semibold px-8"
              >
                <Scale className="h-5 w-5 mr-2" />
                Browse Articles
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Search Section */}
        <SearchBar onSearch={handleSearch} totalArticles={totalArticles} />

        {/* Featured Categories */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-primary mb-6 text-center">
            Explore by Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredCategories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Card key={category.name} className="constitution-card text-center p-4 article-hover cursor-pointer">
                  <CardContent className="p-0">
                    <div className="mb-3">
                      <IconComponent 
                        className="h-8 w-8 mx-auto mb-2" 
                        style={{ color: `hsl(var(--${category.color}))` }}
                      />
                    </div>
                    <h3 className="font-medium text-sm text-primary mb-2 leading-tight">
                      {category.name}
                    </h3>
                    <Badge variant="secondary" className="text-xs">
                      {category.articles} articles
                    </Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Search Results or Articles */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-primary">
              {isSearching ? `Search Results (${searchResults.length})` : 'Constitutional Articles'}
            </h2>
            {isSearching && (
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchResults(articles.slice(0, 12));
                  setIsSearching(false);
                }}
              >
                Clear Search
              </Button>
            )}
          </div>

          {searchResults.length === 0 ? (
            <Card className="constitution-card p-8 text-center">
              <div className="text-muted-foreground">
                <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">No Articles Found</h3>
                <p>Try adjusting your search criteria or browse all articles.</p>
              </div>
            </Card>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {searchResults.map((article) => (
                  <ArticleCard key={article.article} article={article} />
                ))}
              </div>

              {/* Load More Button */}
              {!isSearching && searchResults.length < articles.length && (
                <div className="text-center">
                  <Button 
                    onClick={loadMoreArticles}
                    variant="outline"
                    size="lg"
                    className="px-8"
                  >
                    Load More Articles
                  </Button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          <Card className="constitution-card text-center p-6">
            <CardContent className="p-0">
              <div className="text-3xl font-bold text-constitution-saffron mb-2">{totalArticles}</div>
              <div className="text-sm text-muted-foreground">Total Articles</div>
            </CardContent>
          </Card>
          <Card className="constitution-card text-center p-6">
            <CardContent className="p-0">
              <div className="text-3xl font-bold text-constitution-green mb-2">12</div>
              <div className="text-sm text-muted-foreground">Parts</div>
            </CardContent>
          </Card>
          <Card className="constitution-card text-center p-6">
            <CardContent className="p-0">
              <div className="text-3xl font-bold text-constitution-navy mb-2">12</div>
              <div className="text-sm text-muted-foreground">Schedules</div>
            </CardContent>
          </Card>
          <Card className="constitution-card text-center p-6">
            <CardContent className="p-0">
              <div className="text-3xl font-bold text-constitution-saffron mb-2">26</div>
              <div className="text-sm text-muted-foreground">Nov 1949</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};