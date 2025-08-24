import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, X, RotateCcw } from "lucide-react";
import { useState } from "react";

interface FilterBarProps {
  className?: string;
}

export function FilterBar({ className }: FilterBarProps) {
  const [selectedMarkets, setSelectedMarkets] = useState<string[]>(['UKI', 'DACH']);
  const [selectedSegments, setSelectedSegments] = useState<string[]>(['MID']);
  const [selectedMonth, setSelectedMonth] = useState('2024-08');

  const markets = ['UKI', 'DACH', 'BENELUX', 'NORDICS', 'FRANCE'];
  const segments = ['SMB', 'MID', 'ENT'];

  const toggleMarket = (market: string) => {
    setSelectedMarkets(prev => 
      prev.includes(market) 
        ? prev.filter(m => m !== market)
        : [...prev, market]
    );
  };

  const toggleSegment = (segment: string) => {
    setSelectedSegments(prev => 
      prev.includes(segment) 
        ? prev.filter(s => s !== segment)
        : [...prev, segment]
    );
  };

  const resetFilters = () => {
    setSelectedMarkets([]);
    setSelectedSegments([]);
    setSelectedMonth('2024-08');
  };

  return (
    <div className={`flex flex-wrap items-center gap-4 p-4 bg-muted/25 border rounded-lg ${className}`}>
      {/* Month selector */}
      <div className="flex items-center gap-2">
        <Calendar className="h-4 w-4 text-muted-foreground" />
        <Select value={selectedMonth} onValueChange={setSelectedMonth}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2024-06">June 2024</SelectItem>
            <SelectItem value="2024-07">July 2024</SelectItem>
            <SelectItem value="2024-08">August 2024</SelectItem>
            <SelectItem value="2024-09">September 2024</SelectItem>
            <SelectItem value="2024-10">October 2024</SelectItem>
            <SelectItem value="2024-11">November 2024</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Market filters */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground">Markets:</span>
        <div className="flex flex-wrap gap-1">
          {markets.map(market => (
            <Badge
              key={market}
              variant={selectedMarkets.includes(market) ? "default" : "outline"}
              className="cursor-pointer hover:bg-primary/80 transition-colors"
              onClick={() => toggleMarket(market)}
            >
              {market}
              {selectedMarkets.includes(market) && (
                <X className="h-3 w-3 ml-1" />
              )}
            </Badge>
          ))}
        </div>
      </div>

      {/* Segment filters */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground">Segments:</span>
        <div className="flex flex-wrap gap-1">
          {segments.map(segment => (
            <Badge
              key={segment}
              variant={selectedSegments.includes(segment) ? "default" : "outline"}
              className="cursor-pointer hover:bg-primary/80 transition-colors"
              onClick={() => toggleSegment(segment)}
            >
              {segment}
              {selectedSegments.includes(segment) && (
                <X className="h-3 w-3 ml-1" />
              )}
            </Badge>
          ))}
        </div>
      </div>

      {/* Reset button */}
      <Button 
        variant="outline" 
        size="sm" 
        onClick={resetFilters}
        className="ml-auto"
      >
        <RotateCcw className="h-4 w-4 mr-2" />
        Reset
      </Button>
    </div>
  );
}