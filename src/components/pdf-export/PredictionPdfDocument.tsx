import { Document, Font, Image, Page, Text, View } from "@react-pdf/renderer";
import {
  AIAnalysisSummary,
  ContributingFactor,
  ProjectProposal,
} from "@/types/prediction";
import { Recommendation } from "@/types/recommendation/recommendation.type";
import dostLogo from "@/assets/images/dost.png";
import { styles } from "@/components/pdf-export/styles";
import {
  formatBudgetWithPeso,
  formatDateString,
  getImpactColor,
} from "@/utils/pdf-export/exportHelper";
import { getProgressColor } from "@/utils/prediction";

interface PredictionPdfDocumentProps {
  selectedProject: ProjectProposal;
  contributingFactors: ContributingFactor[];
  aiAnalysis: AIAnalysisSummary;
  recommendations: Recommendation[];
  generatedAt: string;
}

Font.register({
  family: "Roboto",
  src: "https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.66/fonts/Roboto/Roboto-Regular.ttf",
});

export function PredictionPdfDocument({
  selectedProject,
  contributingFactors,
  aiAnalysis,
  recommendations,
  generatedAt,
}: PredictionPdfDocumentProps) {
  const sortedFactors = [...contributingFactors].sort(
    (first, second) => second.score - first.score
  );
  const formattedBudget = formatBudgetWithPeso(selectedProject.budget);
  const hasPeso = formattedBudget.includes("\u20B1");
  const budgetValue = formattedBudget.replace("\u20B1", "");

  const logo = dostLogo as unknown as { src: string } | string;
  const dostLogoSrc = typeof logo === "string" ? logo : logo.src;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image src={dostLogoSrc} style={styles.headerLogoLeft} />
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTextPrimary}>
              Republic of the Philippines
            </Text>
            <Text style={styles.headerTextBold}>
              Department of Science and Technology – Region VI
            </Text>
            <Text style={styles.headerTextPrimary}>
              Decision Support System
            </Text>
          </View>
          <View style={styles.headerLogoSpacer} />
        </View>

        <View style={styles.horizontalLineMain} />

        <Text style={styles.title}>AI Prediction Evaluation Result</Text>
        <Text style={styles.subtitle}>
          Comprehensive analysis of project proposal success probability
        </Text>

        <Text style={styles.sectionTitle}>Project Overview</Text>
        <View style={styles.tableContainer}>
          <View style={styles.tableRow}>
            <Text style={[styles.tableColKey, styles.textKey]}>
              Project Title
            </Text>
            <Text style={[styles.tableColValue, styles.textValue]}>
              {selectedProject.title}
            </Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={[styles.tableColKey, styles.textKey]}>Proponent</Text>
            <Text style={[styles.tableColValue, styles.textValue]}>
              {selectedProject.proponent}
            </Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={[styles.tableColKey, styles.textKey]}>Sector</Text>
            <Text style={[styles.tableColValue, styles.textValue]}>
              {selectedProject.sector}
            </Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={[styles.tableColKey, styles.textKey]}>Budget</Text>
            <Text style={[styles.tableColValue, styles.textValue]}>
              {hasPeso && (
                <Text style={{ fontFamily: "Roboto" }}>{"\u20B1"}</Text>
              )}
              {budgetValue}
            </Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={[styles.tableColKey, styles.textKey]}>
              Evaluation Date
            </Text>
            <Text style={[styles.tableColValue, styles.textValue]}>
              {formatDateString(selectedProject.analysisDate)}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Prediction Results</Text>
        <View style={styles.predictionRow}>
          <View style={styles.predictionCol}>
            <View style={styles.bulletRow}>
              <Text style={styles.bulletPoint}>•</Text>
              <Text style={styles.predictionLabel}>Predicted Success Rate</Text>
            </View>
            <Text
              style={[
                styles.predictionValue,
                { color: getProgressColor(selectedProject.successRate) },
              ]}
            >
              {selectedProject.successRate}%
            </Text>
          </View>
          <View style={styles.predictionCol}>
            <View style={styles.bulletRow}>
              <Text style={styles.bulletPoint}>•</Text>
              <Text style={styles.predictionLabel}>Model Confidence</Text>
            </View>
            <Text
              style={[
                styles.predictionValue,
                { color: getProgressColor(selectedProject.confidence) },
              ]}
            >
              {selectedProject.confidence}%
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Contributing Factors Assessment</Text>
        <View style={styles.factorHeaderRow}>
          <Text style={styles.factorHeaderTextLeft}>Evaluation Criteria</Text>
          <Text style={styles.factorHeaderTextRight}>Score</Text>
        </View>
        {sortedFactors.map((factor) => (
          <View style={styles.factorRow} key={factor.factor}>
            <Text style={styles.factorTextLeft}>{factor.factor}</Text>
            <Text style={styles.factorTextRight}>{factor.score}%</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle} break>
          AI Analysis Summary
        </Text>
        <Text style={styles.summarySectionHeading}>Strengths Identified</Text>
        <Text style={styles.summaryText}>{aiAnalysis.strengths}</Text>
        <Text style={styles.summarySectionHeading}>Areas for Attention</Text>
        <Text style={styles.summaryText}>{aiAnalysis.areasForAttention}</Text>
        <Text style={styles.summarySectionHeading}>Market Assessment</Text>
        <Text style={styles.summaryText}>{aiAnalysis.marketAssessment}</Text>

        <Text style={styles.sectionTitle}>Recommendations</Text>
        {recommendations.length === 0 ? (
          <Text style={styles.summaryText}>
            No recommendations were generated for this evaluation.
          </Text>
        ) : (
          recommendations.map((recommendation) => (
            <View key={recommendation.id} style={styles.recommendationItem}>
              <Text style={styles.recommendationTitle}>
                {recommendation.title}
              </Text>
              <Text style={styles.recommendationMeta}>
                <Text style={styles.recommendationCategory}>
                  {recommendation.category}
                </Text>{" "}
                -{" "}
                <Text
                  style={{
                    fontFamily: "Times-Bold",
                    color: getImpactColor(recommendation.impact),
                  }}
                >
                  {recommendation.impact}
                </Text>
              </Text>
              <Text style={styles.summaryText}>
                {recommendation.description}
              </Text>
              {recommendation.actionItems.length > 0 && (
                <View>
                  <Text style={styles.summarySectionHeading}>Action Items</Text>
                  {recommendation.actionItems.map((item, index) => (
                    <View
                      key={`${recommendation.id}-${item.id ?? index}`}
                      style={styles.actionItemRow}
                    >
                      <Text style={styles.bulletPoint}>•</Text>
                      <Text style={styles.summaryText}>{item.description}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          ))
        )}

        <Text style={styles.footer} fixed>
          Report generated on {new Date(generatedAt).toLocaleString()} | Refacto
          Team
        </Text>
      </Page>
    </Document>
  );
}
