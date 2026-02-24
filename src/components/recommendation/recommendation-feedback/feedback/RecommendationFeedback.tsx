import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import { Recommendation } from "@/types/recommendation/recommendation.type";
import { toast } from "sonner";
import {
  FeedbackHeader,
  FeedbackInfoBanner,
} from "@/components/recommendation/recommendation-feedback/feedback-header/FeedbackHeader";
import { FeedbackSelection } from "@/components/recommendation/recommendation-feedback/feedback-selection/FeedbackSelection";
import { FeedbackFooter } from "@/components/recommendation/recommendation-feedback/feedback-footer/FeedbackFooter";

interface RecommendationFeedbackProps {
  recommendations: Recommendation[];
}

export function RecommendationFeedback({
  recommendations,
}: RecommendationFeedbackProps) {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [selectedRecommendations, setSelectedRecommendations] = useState<
    string[]
  >([]);
  const [feedbackCategories, setFeedbackCategories] = useState<string[]>([]);
  const [otherCategory, setOtherCategory] = useState("");
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const handleRecommendationToggle = (id: string) => {
    setSelectedRecommendations((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const handleCategoryToggle = (category: string) => {
    setFeedbackCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleFeedbackSubmit = () => {
    if (selectedRecommendations.length === 0) {
      toast.error(
        "Please select at least one recommendation to provide feedback on"
      );
      return;
    }
    if (feedbackCategories.length === 0) {
      toast.error("Please select at least one feedback category");
      return;
    }

    toast.success(
      "Feedback submitted! Thank you for improving our recommendations."
    );
    setFeedbackSubmitted(true);
    setFeedbackOpen(false);

    setTimeout(() => {
      setSelectedRecommendations([]);
      setFeedbackCategories([]);
      setOtherCategory("");
      setFeedbackText("");
    }, 500);
  };

  const handleCancel = () => {
    setSelectedRecommendations([]);
    setFeedbackCategories([]);
    setOtherCategory("");
    setFeedbackText("");
    setFeedbackOpen(false);
  };

  return (
    <Card className="border-gray-200 bg-white shadow-sm">
      <Collapsible
        open={feedbackSubmitted ? false : feedbackOpen}
        onOpenChange={(open) => {
          if (feedbackSubmitted) return;
          setFeedbackOpen(open);
        }}
      >
        <FeedbackHeader
          feedbackOpen={feedbackOpen}
          feedbackSubmitted={feedbackSubmitted}
        />

        <CollapsibleContent>
          <CardContent className="space-y-5 pt-0 border-t">
            <FeedbackInfoBanner />

            {/* Feedback Form */}
            <FeedbackSelection
              recommendations={recommendations}
              selectedRecommendationIds={selectedRecommendations}
              onToggleRecommendation={handleRecommendationToggle}
              selectedCategoryIds={feedbackCategories}
              otherCategoryText={otherCategory}
              onToggleCategory={handleCategoryToggle}
              onChangeOtherText={setOtherCategory}
            />

            <FeedbackFooter
              value={feedbackText}
              onChange={setFeedbackText}
              onSubmit={handleFeedbackSubmit}
              onCancel={handleCancel}
            />
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
