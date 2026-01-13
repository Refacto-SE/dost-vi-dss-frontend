import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Textarea } from "../../ui/textarea";
import { Label } from "../../ui/label";
import { Checkbox } from "../../ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../ui/collapsible";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../ui/tooltip";
import {
  MessageSquare,
  ChevronUp,
  Send,
  Info,
  HelpCircle,
  CheckCircle,
} from "lucide-react";
import { Recommendation } from "@/types/recommendation/recommendation.type";
import { toast } from "sonner";

interface RecommendationFeedbackProps {
  recommendations: Recommendation[];
}

export function RecommendationFeedback({
  recommendations,
}: RecommendationFeedbackProps) {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [selectedRecommendations, setSelectedRecommendations] = useState<
    number[]
  >([]);
  const [feedbackCategories, setFeedbackCategories] = useState<string[]>([]);
  const [otherCategory, setOtherCategory] = useState("");
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const handleRecommendationToggle = (id: number) => {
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
      <Collapsible open={feedbackOpen} onOpenChange={setFeedbackOpen}>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <MessageSquare className="w-5 h-5 text-[#FCD116]" />
                <CardTitle className="text-[#0033A0]">
                  Improve These Recommendations
                </CardTitle>
                {feedbackSubmitted && (
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Feedback Submitted
                  </Badge>
                )}
              </div>
              <CardDescription className="text-sm">
                Help us improve AI recommendations by sharing your expert
                insights
              </CardDescription>
            </div>
            <CollapsibleTrigger asChild>
              <Button
                variant="outline"
                size="default"
                className="border-[#FCD116] text-yellow-900 hover:bg-[#FCD116]/5"
              >
                {feedbackOpen ? (
                  <>
                    <ChevronUp className="w-4 h-4 mr-2" />
                    Close
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Submit Correction or Suggestion
                  </>
                )}
              </Button>
            </CollapsibleTrigger>
          </div>
        </CardHeader>

        <CollapsibleContent>
          <CardContent className="space-y-5 pt-0 border-t">
            {/* Info Banner */}
            <div className="p-3 bg-amber-50 rounded-md border border-amber-100 flex items-start gap-2 mt-4">
              <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-gray-600">
                Your expertise helps refine future recommendations. Select
                recommendations that need improvement and specify the type of
                issues.
              </p>
            </div>

            {/* Feedback Form */}
            <div className="space-y-4">
              {/* Select Recommendations */}
              <div className="space-y-3">
                <div className="flex items-center gap-1.5">
                  <Label className="text-sm font-medium text-gray-700">
                    Select Recommendation(s) to Improve{" "}
                    <span className="text-[#CE1126]">*</span>
                  </Label>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="w-3.5 h-3.5 text-gray-400 hover:text-gray-600 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p className="text-sm">
                          Select which recommendations need correction or
                          improvement based on your expert evaluation.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <p className="text-xs text-gray-500">
                  Check all that apply (at least one required)
                </p>

                <div className="space-y-2 p-4 bg-gray-50 rounded-md border border-gray-200 max-h-60 overflow-y-auto">
                  {recommendations.map((rec) => (
                    <div key={rec.id} className="flex items-start gap-2">
                      <Checkbox
                        id={`rec-${rec.id}`}
                        checked={selectedRecommendations.includes(rec.id)}
                        onCheckedChange={() =>
                          handleRecommendationToggle(rec.id)
                        }
                      />
                      <label
                        htmlFor={`rec-${rec.id}`}
                        className="text-sm cursor-pointer leading-tight flex-1"
                      >
                        <span className="font-medium">{rec.category}:</span>{" "}
                        {rec.title}
                      </label>
                    </div>
                  ))}
                </div>

                {selectedRecommendations.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs text-gray-600">
                      Selected {selectedRecommendations.length}{" "}
                      recommendation(s)
                    </span>
                  </div>
                )}
              </div>

              {/* Feedback Categories */}
              <div className="space-y-3">
                <div className="flex items-center gap-1.5">
                  <Label className="text-sm font-medium text-gray-700">
                    Type of Issue/Improvement{" "}
                    <span className="text-[#CE1126]">*</span>
                  </Label>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="w-3.5 h-3.5 text-gray-400 hover:text-gray-600 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p className="text-sm">
                          Specify what aspects of the recommendations need
                          improvement. This helps the AI learn from your
                          expertise.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <p className="text-xs text-gray-500">
                  Select all that apply (at least one required)
                </p>

                <div className="space-y-2 p-4 bg-gray-50 rounded-md border border-gray-200">
                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="cat-missing"
                      checked={feedbackCategories.includes(
                        "missing-critical-recommendation"
                      )}
                      onCheckedChange={() =>
                        handleCategoryToggle("missing-critical-recommendation")
                      }
                    />
                    <label
                      htmlFor="cat-missing"
                      className="text-sm cursor-pointer leading-tight"
                    >
                      Missing critical recommendation
                    </label>
                  </div>

                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="cat-priority"
                      checked={feedbackCategories.includes(
                        "incorrect-priority-timeline"
                      )}
                      onCheckedChange={() =>
                        handleCategoryToggle("incorrect-priority-timeline")
                      }
                    />
                    <label
                      htmlFor="cat-priority"
                      className="text-sm cursor-pointer leading-tight"
                    >
                      Incorrect priority or unrealistic timeline
                    </label>
                  </div>

                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="cat-impractical"
                      checked={feedbackCategories.includes(
                        "impractical-infeasible"
                      )}
                      onCheckedChange={() =>
                        handleCategoryToggle("impractical-infeasible")
                      }
                    />
                    <label
                      htmlFor="cat-impractical"
                      className="text-sm cursor-pointer leading-tight"
                    >
                      Impractical or infeasible suggestion
                    </label>
                  </div>

                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="cat-cost"
                      checked={feedbackCategories.includes(
                        "missing-cost-resource"
                      )}
                      onCheckedChange={() =>
                        handleCategoryToggle("missing-cost-resource")
                      }
                    />
                    <label
                      htmlFor="cat-cost"
                      className="text-sm cursor-pointer leading-tight"
                    >
                      Missing cost or resource considerations
                    </label>
                  </div>

                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="cat-alternative"
                      checked={feedbackCategories.includes(
                        "better-alternative-available"
                      )}
                      onCheckedChange={() =>
                        handleCategoryToggle("better-alternative-available")
                      }
                    />
                    <label
                      htmlFor="cat-alternative"
                      className="text-sm cursor-pointer leading-tight"
                    >
                      Better alternative approach available
                    </label>
                  </div>

                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="cat-regulatory"
                      checked={feedbackCategories.includes(
                        "regulatory-compliance-concerns"
                      )}
                      onCheckedChange={() =>
                        handleCategoryToggle("regulatory-compliance-concerns")
                      }
                    />
                    <label
                      htmlFor="cat-regulatory"
                      className="text-sm cursor-pointer leading-tight"
                    >
                      Regulatory or compliance concerns overlooked
                    </label>
                  </div>

                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="cat-context"
                      checked={feedbackCategories.includes(
                        "lacks-local-context"
                      )}
                      onCheckedChange={() =>
                        handleCategoryToggle("lacks-local-context")
                      }
                    />
                    <label
                      htmlFor="cat-context"
                      className="text-sm cursor-pointer leading-tight"
                    >
                      Lacks Philippine/local context or cultural considerations
                    </label>
                  </div>

                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="cat-redundant"
                      checked={feedbackCategories.includes(
                        "redundant-overlapping"
                      )}
                      onCheckedChange={() =>
                        handleCategoryToggle("redundant-overlapping")
                      }
                    />
                    <label
                      htmlFor="cat-redundant"
                      className="text-sm cursor-pointer leading-tight"
                    >
                      Redundant or overlapping with other recommendations
                    </label>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Checkbox
                        id="cat-others"
                        checked={feedbackCategories.includes("others")}
                        onCheckedChange={() => handleCategoryToggle("others")}
                      />
                      <label
                        htmlFor="cat-others"
                        className="text-sm cursor-pointer leading-tight font-medium"
                      >
                        Others (please specify):
                      </label>
                    </div>
                    {feedbackCategories.includes("others") && (
                      <input
                        type="text"
                        placeholder="Specify other issue type..."
                        value={otherCategory}
                        onChange={(e) => setOtherCategory(e.target.value)}
                        className="w-full ml-6 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0033A0] focus:border-transparent"
                      />
                    )}
                  </div>
                </div>

                {feedbackCategories.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs text-gray-600">Selected:</span>
                    {feedbackCategories.map((cat) => (
                      <Badge key={cat} variant="secondary" className="text-xs">
                        {cat === "others"
                          ? otherCategory || "Others"
                          : cat
                              .split("-")
                              .map(
                                (word) =>
                                  word.charAt(0).toUpperCase() + word.slice(1)
                              )
                              .join(" ")}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              {/* Additional Comments - Optional */}
              <div className="space-y-2">
                <Label
                  htmlFor="recommendation-feedback"
                  className="text-sm font-medium text-gray-700"
                >
                  Additional Comments (Optional)
                </Label>
                <Textarea
                  id="recommendation-feedback"
                  placeholder="Share any additional thoughts, suggestions, or details...

For example:
• I think recommendation #2 should focus more on funding options rather than technology
• There's a missing recommendation about partnering with local suppliers
• The 2-week timeline seems too short given our permit requirements
• Instead of hiring full-time staff, we could work with consultants first"
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  rows={5}
                  className="resize-none text-sm"
                />
                <p className="text-xs text-gray-500">
                  {feedbackText.length}/1000 characters
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button
                onClick={handleFeedbackSubmit}
                className="flex-1 bg-[#0033A0] hover:bg-[#0033A0]/90"
              >
                <Send className="w-4 h-4 mr-2" />
                Submit Feedback
              </Button>
              <Button onClick={handleCancel} variant="outline" className="px-6">
                Cancel
              </Button>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
