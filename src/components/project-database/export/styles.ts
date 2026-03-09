import { StyleSheet, Font } from "@react-pdf/renderer";

Font.register({
  family: "Roboto",
  fonts: [
    {
      src: "https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Me5Q.ttf",
      fontWeight: "normal",
    },
    {
      src: "https://fonts.gstatic.com/s/roboto/v30/KFOlCnqEu92Fr1MmWUlvAx05IsDqlA.ttf",
      fontWeight: "bold",
    },
  ],
});

export const styles = StyleSheet.create({
  page: {
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 28,
    backgroundColor: "#ffffff",
    fontFamily: "Roboto",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  headerLogoLeft: {
    width: 35,
    height: 35,
    objectFit: "contain",
    marginRight: 15,
  },
  headerDummyRight: {
    width: 35,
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
  title: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 6,
    textAlign: "center",
    color: "#000000",
  },
  dateRange: {
    fontSize: 8,
    marginBottom: 8,
    color: "#000000",
    textAlign: "center",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderTopWidth: 1,
    borderColor: "#d1d5db",
    borderLeftWidth: 1,
    borderRightWidth: 1,
    alignItems: "stretch",
    minHeight: 18,
    marginTop: -1, // Overlaps top border with previous row's bottom border
  },
  headerRow: {
    backgroundColor: "#f3f4f6",
    marginTop: 0, // No overlap for the header
  },
  colProjectName: {
    width: "22%",
    paddingHorizontal: 4,
    paddingVertical: 3,
    borderRightWidth: 1,
    borderColor: "#d1d5db",
    justifyContent: "center",
    textAlign: "center",
  },
  colProponent: {
    width: "18%",
    paddingHorizontal: 4,
    paddingVertical: 3,
    borderRightWidth: 1,
    borderColor: "#d1d5db",
    justifyContent: "center",
  },
  colSector: {
    width: "12%",
    paddingHorizontal: 4,
    paddingVertical: 3,
    borderRightWidth: 1,
    borderColor: "#d1d5db",
    justifyContent: "center",
  },
  colBudget: {
    width: "12%",
    paddingHorizontal: 4,
    paddingVertical: 3,
    borderRightWidth: 1,
    borderColor: "#d1d5db",
    justifyContent: "center",
    textAlign: "right",
  },
  colSuccessRate: {
    width: "12%",
    paddingHorizontal: 4,
    paddingVertical: 3,
    borderRightWidth: 1,
    borderColor: "#d1d5db",
    justifyContent: "center",
    textAlign: "center",
  },
  colStatus: {
    width: "12%",
    paddingHorizontal: 4,
    paddingVertical: 3,
    borderRightWidth: 1,
    borderColor: "#d1d5db",
    justifyContent: "center",
    textAlign: "center",
  },
  colDate: {
    width: "12%",
    paddingHorizontal: 4,
    paddingVertical: 3,
    justifyContent: "center",
    textAlign: "center",
  },
  cellHeaderLeft: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "left",
  },
  cellHeaderRight: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "right",
  },
  cellHeaderCenter: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
  },
  cellDataLeft: {
    fontSize: 7,
    color: "#111827",
    textAlign: "left",
  },
  cellDataRight: {
    fontSize: 7,
    color: "#111827",
    textAlign: "right",
  },
  cellDataCenter: {
    fontSize: 7,
    color: "#111827",
    textAlign: "center",
  },
  footer: {
    position: "absolute",
    bottom: 20,
    left: 30,
    right: 30,
    fontSize: 8,
    color: "#6b7280",
    textAlign: "center",
  },
});
