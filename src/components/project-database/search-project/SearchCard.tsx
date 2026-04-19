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
    <Card
      className="mx-auto w-full min-w-0 max-w-5xl border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm"
      data-tour="project-database-search"
    >
      <CardHeader className="space-y-1 px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <div className="min-w-0">
            <CardTitle className="flex items-center gap-2 text-primary">
              <Search className="h-5 w-5 shrink-0" />
              Search Projects
            </CardTitle>
            <CardDescription className="mt-1.5">
              Find projects by title, company name, or sector
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-4 sm:px-6">
        <div className="flex items-center gap-4">
          <div className="relative min-w-0 flex-1 rounded-lg bg-slate-50/60 shadow-xs ring-1 ring-slate-200/70">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="min-h-11 touch-manipulation bg-white pl-10 text-base md:min-h-10 md:text-sm"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
