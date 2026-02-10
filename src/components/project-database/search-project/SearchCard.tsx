import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface SearchCardProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export function SearchCard({ searchTerm, onSearchChange }: SearchCardProps) {
  return (
    <Card className="bg-linear-to-r from-blue-50 to-red-50 border-blue/20 shadow-md max-w-5xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <Search className="w-5 h-5" />
          Search Projects
        </CardTitle>
        <CardDescription>
          Find projects by title, company name, or sector
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 ">
          <div className="relative flex-1 bg-gray-50 rounded-lg shadow-xs">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
