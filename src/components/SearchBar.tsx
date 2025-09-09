import { useState } from 'react';
import { Search, Hash } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface SearchBarProps {
  onSearch: (query: string, articleNumber?: number) => void;
  totalArticles: number;
}

export const SearchBar = ({ onSearch, totalArticles }: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [articleNumber, setArticleNumber] = useState('');

  const handleSearch = () => {
    const articleNum = articleNumber ? parseInt(articleNumber) : undefined;
    onSearch(query, articleNum);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <Card className="constitution-card p-6 mb-8">
      <div className="space-y-4">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-semibold text-primary mb-2">
            Search the Constitution of India
          </h2>
          <p className="text-muted-foreground">
            Explore {totalArticles} articles • Search by title, content, or article number
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative search-glow">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search articles by title or content..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pl-10 h-12 text-base"
            />
          </div>
          
          <div className="relative search-glow md:w-48">
            <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Article #"
              type="number"
              value={articleNumber}
              onChange={(e) => setArticleNumber(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pl-10 h-12 text-base"
              min="0"
              max="395"
            />
          </div>
          
          <Button 
            onClick={handleSearch} 
            className="h-12 px-8 bg-constitution-saffron hover:bg-constitution-saffron/90 text-white font-medium"
          >
            Search
          </Button>
        </div>
        
        <div className="text-center text-sm text-muted-foreground">
          <p>
            Try: "fundamental rights", "parliament", "citizenship" or article numbers 0-395
          </p>
        </div>
      </div>
    </Card>
  );
};