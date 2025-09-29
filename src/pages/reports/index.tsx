import ReportTable from "./components/reports-table/ReportTable";
import Title from "./components/Title";

import useReports from "./hooks/useReports";
import { useUiStore } from "@/store/uiStore";
import { getReportsTableColumns, getDictionary } from "./utils/functions";
import { ReportType } from "@/services/interfaces/reports.ts";

const ReportsPage = () => {
  const language = useUiStore((state) => state.language);
  const dictionary = getDictionary(language);

  const {
    loadingReports,
    //reportsData,
    /*totalItems,
    totalPages,
    currentPage,
    handlePageChange,*/
  } = useReports();

  const mockData: ReportType[] = [
    {
      transaction_id: "1234",
      type: "",
      date: "",
      branch: "Bjungle",
      value: 320000,
      token: "ey123",
      origin_product_number: "2123",
      id: "ddsa22",
      destination_product_number: "dsads",
      status: "active",
    },
    {
      transaction_id: "5678",
      type: "",
      date: "",
      branch: "Ecapture",
      value: 100000,
      token: "ey120",
      origin_product_number: "2123",
      id: "ddsa22",
      destination_product_number: "dsads",
      status: "active",
    },
    {
      transaction_id: "9023",
      type: "",
      date: "",
      branch: "Sky",
      value: 792942,
      token: "ey120",
      origin_product_number: "2123",
      id: "ddsa22",
      destination_product_number: "dsads",
      status: "deactive",
    },
  ];

  return (
    <div>
      <Title />
      <ReportTable
        loadingReports={loadingReports}
        columns={getReportsTableColumns(dictionary)}
        data={mockData || []}
        totalItems={10}
        totalPages={3}
        currentPage={1}
        handlePageChange={() => {
          console.log("Cambio de página (mock)");
        }}
        /*data={reportsData?.data || []}
        totalItems={totalItems}
        totalPages={totalPages}
        currentPage={currentPage}
        handlePageChange={handlePageChange}*/
      />
    </div>
  );
};

export default ReportsPage;
