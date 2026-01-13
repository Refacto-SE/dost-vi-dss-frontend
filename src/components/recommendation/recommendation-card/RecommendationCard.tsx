import React from "react";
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
import { Input } from "../../ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../ui/tooltip";
import { Target, CheckCircle, Edit, Save, X } from "lucide-react";
import { Recommendation } from "@/types/recommendation/recommendation.type";
import { ImpactColors } from "@/types/recommendation/recommendation.type";
import { toast } from "sonner";

interface RecommendationCardProps {
  recommendation: Recommendation;
  isExpanded: boolean;
  isEditing: boolean;
  onToggleExpand: () => void;
  onEditClick: (e: React.MouseEvent) => void;
  onCancelEdit: (e: React.MouseEvent) => void;
  onSaveEdit?: (e: React.MouseEvent) => void;
  editedData: Recommendation | null;
  onEditedDataChange: (data: Recommendation) => void;
}

const impactColors: ImpactColors = {
  High: "bg-[#CE1126]/10 text-[#CE1126] border-[#CE1126]/30",
  Critical: "bg-[#CE1126]/10 text-[#CE1126] border-[#CE1126]/30",
  Urgent: "bg-orange-100 text-orange-700 border-orange-200",
  Medium: "bg-[#FCD116]/20 text-yellow-800 border-[#FCD116]/40",
  Low: "bg-green-100 text-green-700 border-green-200",
  Consideration: "bg-gray-100 text-gray-700 border-gray-200",
  Emergency: "bg-[#CE1126]/10 text-[#CE1126] border-[#CE1126]/30",
};

export function RecommendationCard({
  recommendation,
  isExpanded,
  isEditing,
  onToggleExpand,
  onEditClick,
  onCancelEdit,
  onSaveEdit,
  editedData,
  onEditedDataChange,
}: RecommendationCardProps) {
  const displayData = isEditing && editedData ? editedData : recommendation;

  const handleSaveEdit = async (e: React.MouseEvent) => {
    e.stopPropagation();

    toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
      loading: "Saving corrections and retraining AI model...",
      success: () => {
        if (onSaveEdit) {
          onSaveEdit(e);
        }
        return "Changes saved! The AI model will be retrained with your expert corrections.";
      },
      error: "Error saving changes",
    });
  };

  const handleDetailChange = (index: number, value: string) => {
    if (!editedData) return;
    const newDetails = [...editedData.details];
    newDetails[index] = value;
    onEditedDataChange({ ...editedData, details: newDetails });
  };

  const handleAddDetail = () => {
    if (!editedData) return;
    onEditedDataChange({
      ...editedData,
      details: [...editedData.details, ""],
    });
  };

  const handleRemoveDetail = (index: number) => {
    if (!editedData) return;
    const newDetails = editedData.details.filter((_, i) => i !== index);
    onEditedDataChange({ ...editedData, details: newDetails });
  };

  const Icon = recommendation.icon;

  return (
    <Card
      className={`transition-all duration-200 hover:shadow-md ${
        isExpanded ? "ring-2 ring-[#0033A0]/20" : ""
      } ${isEditing ? "ring-2 ring-[#FCD116]" : "cursor-pointer"}`}
      onClick={() => !isEditing && onToggleExpand()}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1">
            <div
              className={`w-10 h-10 ${recommendation.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}
            >
              <Icon className={`w-5 h-5 ${recommendation.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              {isEditing ? (
                <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
                  <div>
                    <Label className="text-xs text-muted-foreground mb-1">
                      Category
                    </Label>
                    <Input
                      value={displayData.category}
                      onChange={(e) =>
                        onEditedDataChange({
                          ...displayData,
                          category: e.target.value,
                        })
                      }
                      className="h-8 text-sm"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground mb-1">
                      Title
                    </Label>
                    <Input
                      value={displayData.title}
                      onChange={(e) =>
                        onEditedDataChange({
                          ...displayData,
                          title: e.target.value,
                        })
                      }
                      className="h-9"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground mb-1">
                      Description
                    </Label>
                    <Textarea
                      value={displayData.description}
                      onChange={(e) =>
                        onEditedDataChange({
                          ...displayData,
                          description: e.target.value,
                        })
                      }
                      rows={2}
                      className="text-sm resize-none"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground mb-1">
                      Impact
                    </Label>
                    <select
                      value={displayData.impact}
                      onChange={(e) =>
                        onEditedDataChange({
                          ...displayData,
                          impact: e.target.value as Recommendation["impact"],
                        })
                      }
                      className="w-full h-8 text-sm border border-input bg-background px-3 py-1 rounded-md"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                      <option value="Urgent">Urgent</option>
                      <option value="Emergency">Emergency</option>
                      <option value="Consideration">Consideration</option>
                    </select>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className="text-xs">
                      {displayData.category}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`text-xs ${impactColors[displayData.impact]}`}
                    >
                      {displayData.impact} Impact
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{displayData.title}</CardTitle>
                  <CardDescription className="mt-1">
                    {displayData.description}
                  </CardDescription>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0 ml-2">
            {isEditing ? (
              <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        size="sm"
                        variant="default"
                        className="h-8 px-2 bg-green-600 hover:bg-green-700"
                        onClick={handleSaveEdit}
                      >
                        <Save className="w-3.5 h-3.5 mr-1" />
                        Save
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs">
                        Save changes and retrain AI model
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 px-2"
                  onClick={onCancelEdit}
                >
                  <X className="w-3.5 h-3.5 mr-1" />
                  Cancel
                </Button>
              </div>
            ) : (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0"
                      onClick={onEditClick}
                    >
                      <Edit className="w-4 h-4 text-[#0033A0]" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">Edit this recommendation</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent
          className="pt-0"
          onClick={(e) => isEditing && e.stopPropagation()}
        >
          <div className={`border-t pt-4 ${recommendation.borderColor}`}>
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Detailed Action Items
            </h4>
            {isEditing ? (
              <div className="space-y-2">
                {displayData.details.map((detail: string, index: number) => (
                  <div key={index} className="flex items-start gap-2">
                    <Input
                      value={detail}
                      onChange={(e) =>
                        handleDetailChange(index, e.target.value)
                      }
                      className="flex-1 text-sm"
                      placeholder="Action item..."
                    />
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-9 w-9 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={() => handleRemoveDetail(index)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full mt-2"
                  onClick={handleAddDetail}
                >
                  + Add Action Item
                </Button>
              </div>
            ) : (
              <ul className="space-y-2">
                {displayData.details.map((detail: string, index: number) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
