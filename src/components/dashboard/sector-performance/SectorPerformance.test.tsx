/** @vitest-environment jsdom */
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SectorPerformance } from "./SectorPerformance";
import "@testing-library/jest-dom";

const mockSectors = [
  { sector: "Energy", success: 80, projects: 10, trend: 2 },
  { sector: "Finance", success: 60, projects: 5, trend: -1 },
  { sector: "Health", success: 90, projects: 8, trend: 3 },
];

describe("SectorPerformance", () => {
  it("renders header and description", () => {
    render(
      <SectorPerformance
        sectors={mockSectors}
        selectedSector="All Sectors"
        setSelectedSector={vi.fn()}
        sectorSearch=""
        setSectorSearch={vi.fn()}
      />
    );

    expect(screen.getByText(/Sector Performance/i)).toBeInTheDocument();
    expect(
      screen.getByText(/priority sectors · Click a row/i)
    ).toBeInTheDocument();
  });

  it("filters sectors by search", () => {
    const setSectorSearch = vi.fn();
    render(
      <SectorPerformance
        sectors={mockSectors}
        selectedSector="All Sectors"
        setSelectedSector={vi.fn()}
        sectorSearch=""
        setSectorSearch={setSectorSearch}
      />
    );

    const input = screen.getByPlaceholderText(/Search sectors/i);
    fireEvent.change(input, { target: { value: "Fin" } });
    expect(setSectorSearch).toHaveBeenCalledWith("Fin");
  });

  it("sorts sectors by success descending", () => {
    render(
      <SectorPerformance
        sectors={mockSectors}
        selectedSector="All Sectors"
        setSelectedSector={vi.fn()}
        sectorSearch=""
        setSectorSearch={vi.fn()}
      />
    );

    const rows = screen.getAllByText(/^\d+\.\d{2}%$/);
    expect(rows[0]).toHaveTextContent("90.00%");
    expect(rows[1]).toHaveTextContent("80.00%");
    expect(rows[2]).toHaveTextContent("60.00%");
  });

  it("selects and clears a sector", async () => {
    const setSelectedSector = vi.fn();
    render(
      <SectorPerformance
        sectors={mockSectors}
        selectedSector="All Sectors"
        setSelectedSector={setSelectedSector}
        sectorSearch=""
        setSectorSearch={vi.fn()}
      />
    );

    await userEvent.click(screen.getByText("Energy"));
    expect(setSelectedSector).toHaveBeenCalledWith("Energy");

    render(
      <SectorPerformance
        sectors={mockSectors}
        selectedSector="Energy"
        setSelectedSector={setSelectedSector}
        sectorSearch=""
        setSectorSearch={vi.fn()}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: /Clear/i }));
    expect(setSelectedSector).toHaveBeenCalledWith("All Sectors");
  });

  it("shows 'no data' message when empty", () => {
    render(
      <SectorPerformance
        sectors={[]}
        selectedSector="All Sectors"
        setSelectedSector={vi.fn()}
        sectorSearch=""
        setSectorSearch={vi.fn()}
      />
    );

    expect(screen.getAllByText(/No Data Available/i)).toHaveLength(2);
  });
});
