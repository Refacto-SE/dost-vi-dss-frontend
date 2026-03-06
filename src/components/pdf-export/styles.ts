import { StyleSheet } from "@react-pdf/renderer";

export const styles = StyleSheet.create({
  page: {
    padding: 40,
    paddingTop: 40,
    paddingBottom: 60,
    fontSize: 11,
    color: "#000000",
    fontFamily: "Times-Roman",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  headerLogoLeft: {
    width: 60,
    height: 60,
    objectFit: "contain",
    marginRight: 15,
  },
  headerLogoRight: {
    width: 75,
    height: 60,
    objectFit: "contain",
    marginLeft: 15,
  },
  headerTextContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  headerTextPrimary: {
    fontSize: 11,
    fontFamily: "Times-Roman",
    textAlign: "center",
  },
  headerTextBold: {
    fontSize: 11,
    fontFamily: "Times-Bold",
    textAlign: "center",
  },
  horizontalLineMain: {
    borderBottomWidth: 1,
    borderBottomColor: "#000000",
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontFamily: "Times-Roman",
    textAlign: "center",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: "Times-Italic",
    textAlign: "center",
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 15,
    fontFamily: "Times-Bold",
    marginBottom: 10,
    marginTop: 16,
  },
  tableContainer: {
    borderTopWidth: 1,
    borderTopColor: "#d1d5db",
    marginBottom: 10,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#d1d5db",
    paddingVertical: 6,
  },
  tableColKey: {
    width: "30%",
  },
  tableColValue: {
    width: "70%",
  },
  textKey: {
    fontFamily: "Times-Bold",
    fontSize: 12,
  },
  textValue: {
    fontFamily: "Times-Roman",
    fontSize: 12,
  },
  predictionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  predictionCol: {
    width: "45%",
  },
  predictionLabel: {
    fontFamily: "Times-Roman",
    fontSize: 12,
  },
  predictionValue: {
    fontFamily: "Times-Bold",
    fontSize: 24,
    paddingLeft: 10,
    marginTop: 6,
  },
  bulletPoint: {
    marginRight: 6,
    fontSize: 12,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  factorHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#000000",
    paddingBottom: 6,
    marginBottom: 0,
  },
  factorRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#d1d5db",
    paddingVertical: 6,
  },
  factorHeaderTextLeft: {
    fontFamily: "Times-Bold",
    fontSize: 12,
    width: "80%",
  },
  factorHeaderTextRight: {
    fontFamily: "Times-Bold",
    fontSize: 12,
    width: "20%",
    textAlign: "right",
  },
  factorTextLeft: {
    fontFamily: "Times-Roman",
    fontSize: 12,
    width: "80%",
  },
  factorTextRight: {
    fontFamily: "Times-Roman",
    fontSize: 12,
    width: "20%",
    textAlign: "right",
  },
  summaryText: {
    fontFamily: "Times-Roman",
    fontSize: 12,
    lineHeight: 1.5,
    marginBottom: 8,
  },
  summarySectionHeading: {
    fontFamily: "Times-Bold",
    fontSize: 12,
    marginTop: 8,
    marginBottom: 4,
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    fontSize: 10,
    fontFamily: "Times-Italic",
    textAlign: "center",
    color: "#6b7280",
  },
  recommendationItem: {
    marginBottom: 12,
  },
  recommendationTitle: {
    fontFamily: "Times-Bold",
    fontSize: 12,
    marginBottom: 2,
  },
  recommendationMeta: {
    fontFamily: "Times-Italic",
    fontSize: 10,
    marginBottom: 4,
    color: "#4b5563",
  },
  recommendationCategory: {
    fontFamily: "Times-Bold",
  },
  actionItemRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingLeft: 10,
    marginBottom: 2,
  },
});
