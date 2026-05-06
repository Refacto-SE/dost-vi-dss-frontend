import React from "react";
import { Document, Image, Page, Text, View } from "@react-pdf/renderer";
import type { ProjectExportData } from "@/services/project_export.service";
import {
  formatBudgetNumber,
  formatDateString,
} from "@/utils/pdf-export/exportHelper";
import dostLogo from "@/assets/images/dost.png";
import { styles } from "@/components/project-database/export/styles";

interface ProjectDatabasePDFProps {
  data: ProjectExportData[];
  dateRangeText?: string;
}

export const ProjectDatabasePDF = ({
  data,
  dateRangeText,
}: ProjectDatabasePDFProps) => {
  const logo = dostLogo as unknown as { src: string } | string;
  const dostLogoSrc = typeof logo === "string" ? logo : logo.src;

  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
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
          <View style={styles.headerDummyRight} />
        </View>

        <Text style={styles.title}>Evaluated Projects</Text>
        {dateRangeText && (
          <Text style={styles.dateRange}>Date Range: {dateRangeText}</Text>
        )}

        {/* Header */}
        <View style={[styles.tableRow, styles.headerRow]} wrap={false}>
          <View style={styles.colProjectName}>
            <Text style={styles.cellHeaderLeft}>Project Name</Text>
          </View>
          <View style={styles.colProponent}>
            <Text style={styles.cellHeaderLeft}>Proponent</Text>
          </View>
          <View style={styles.colSector}>
            <Text style={styles.cellHeaderLeft}>Sector</Text>
          </View>
          <View style={styles.colBudget}>
            <Text style={styles.cellHeaderCenter}>Amount Requested</Text>
          </View>
          <View style={styles.colSuccessRate}>
            <Text style={styles.cellHeaderCenter}>Success Rate</Text>
          </View>
          <View style={styles.colStatus}>
            <Text style={styles.cellHeaderCenter}>Project Status</Text>
          </View>
          <View style={styles.colDate}>
            <Text style={styles.cellHeaderCenter}>Evaluated Date</Text>
          </View>
        </View>

        {/* Body */}
        {data.map((item, index) => (
          <View key={index} style={styles.tableRow} wrap={false}>
            <View style={styles.colProjectName}>
              <Text style={styles.cellDataLeft}>{item.project_title}</Text>
            </View>
            <View style={styles.colProponent}>
              <Text style={styles.cellDataLeft}>{item.company_name}</Text>
            </View>
            <View style={styles.colSector}>
              <Text style={styles.cellDataLeft}>{item.sector}</Text>
            </View>
            <View style={styles.colBudget}>
              <Text style={styles.cellDataCenter}>
                <Text style={{ fontFamily: "Roboto" }}>{"\u20B1"}</Text>
                {formatBudgetNumber(item.budget)}
              </Text>
            </View>
            <View style={styles.colSuccessRate}>
              <Text style={styles.cellDataCenter}>
                {item.success_score.toFixed(2)}%
              </Text>
              <Text
                style={[styles.cellDataCenter, { fontSize: 6.5, marginTop: 1 }]}
              >
                {item.status_label}
              </Text>
            </View>
            <View style={styles.colStatus}>
              <Text style={styles.cellDataCenter}>{item.project_status}</Text>
            </View>
            <View style={styles.colDate}>
              <Text style={styles.cellDataCenter}>
                {formatDateString(item.evaluated_at)}
              </Text>
            </View>
          </View>
        ))}

        <Text
          style={styles.footer}
          render={({ pageNumber, totalPages }) =>
            `Page ${pageNumber} of ${totalPages} - Refacto Team`
          }
        />
      </Page>
    </Document>
  );
};

export default ProjectDatabasePDF;
