// just some helpers to save Data of Performace test and create csv-file with that data for evaluation
import { appendFileSync, existsSync, readFileSync, writeFile } from "node:fs";

const CSV_PATH = "./src/tests/performance/performance-measurements.csv";

type TESTS =
  | "forward"
  | "backward_total"
  | "backward_unitCost"
  | "backward_netto"
  | "backward_brutto";

const record: Record<string, number> = {
  forward: 0,
  backward_total: 0,
  backward_unitCost: 0,
  backward_netto: 0,
  backward_brutto: 0,
};

export function addPerformanceMeasurment(test: TESTS, value: number): void {
  record[test] = value;
}

export function resetPerformanceMeasurments(): void {
  record.forward = 0;
  record.backward_total = 0;
  record.backward_unitCost = 0;
  record.backward_netto = 0;
  record.backward_brutto = 0;
}

export function appendRecordToCSV(): void {
  const colums = [
    "forward",
    "backward_total",
    "backward_unitCost",
    "backward_netto",
    "backward_brutto",
  ];

  if (!existsSync(CSV_PATH)) {
    writeFile(CSV_PATH, colums.join(",") + "\n", () => {});
  }

  const content = readFileSync(CSV_PATH, 'utf-8');
  const attempt = content.trim().split('\n').length;

  const values = colums.map((colum) => record[colum]);

  const line = values.join(",") + "\n";
  appendFileSync(CSV_PATH, line);
}
