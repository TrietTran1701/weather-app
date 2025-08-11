import { MapPin, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SearchHistoryItem } from '@/types/search';

interface SearchHistoryProps {
  history: SearchHistoryItem[];
  onHistorySelect: (historyItem: SearchHistoryItem) => void;
  onRemoveHistory: (id: string) => void;
}

export function SearchHistory({ history, onHistorySelect, onRemoveHistory }: SearchHistoryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Searches</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {history.map((historyItem) => (
            <div
              key={historyItem.id}
              className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50"
            >
              <div
                className="flex items-center gap-2 flex-1 cursor-pointer"
                onClick={() => onHistorySelect(historyItem)}
              >
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <div>
                  <div className="font-medium">{historyItem.location.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {historyItem.location.country}
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRemoveHistory(historyItem.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
} 