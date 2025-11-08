import XLSX from "xlsx";

export const uploadExcel = async (filePath, body) => {
  const { nameCol, emailCol, nationalityCol } = body;
  const workbook = XLSX.readFile(filePath);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const data = XLSX.utils.sheet_to_json(sheet);

  return data.map(row => ({
    name: row[nameCol],
    email: row[emailCol],
    nationality: row[nationalityCol],
    status: "Pending"
  }));
};
