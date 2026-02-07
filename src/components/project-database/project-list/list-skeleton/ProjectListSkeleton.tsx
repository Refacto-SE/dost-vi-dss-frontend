"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ProjectSkeleton } from "@/components/project-database/project-list-item";

interface ProjectListSkeletonProps {
  items?: number;
}

export function ProjectListSkeleton({ items = 3 }: ProjectListSkeletonProps) {
  return (
    <Card className=" shadow-md max-w-5xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className=" text-lg font-bold text-primary">
            Project Proposals
          </CardTitle>
          <CardDescription className="text-right">
            <Skeleton className="h-4 w-28 inline-block align-middle" />
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 -mt-4">
          {Array.from({ length: items }).map((_, idx) => (
            <ProjectSkeleton key={`project-skeleton-${idx}`} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
