import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { APP_CONSTANTS } from '@/lib/utils/constants';

interface SearchFormProps {
  query: string;
  setQuery: (query: string) => void;
  error: string | null;
  isLoading: boolean;
  onSearch: () => void;
}

export function SearchForm({ query, setQuery, error, isLoading, onSearch }: SearchFormProps) {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Search for a city or country</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Enter city name, country..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button 
            onClick={onSearch}
            disabled={query.length < APP_CONSTANTS.SEARCH.MIN_QUERY_LENGTH || isLoading}
          >
            Search
          </Button>
        </div>
        
        {error && (
          <p className="text-destructive text-sm mt-2">{error}</p>
        )}
      </CardContent>
    </Card>
  );
} 