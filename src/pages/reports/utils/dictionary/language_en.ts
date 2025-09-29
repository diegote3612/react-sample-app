const language_en = {
  title: "General Ledger",
  description:
    "You will have access to all transactions and movements recorded in the system.",

  filters: {
    searchReport: "Search transaction",
    advancedFilters: "Advanced Filters",
  },

  advancedFilters: {
    title: "Advanced Filters",
    description: "Use these filters to refine your transaction search.",
    comingSoon: "Advanced filters will be available here soon.",
    cancel: "Cancel",
    apply: "Apply Filters",
  },

  reportsTable: {
    noReports: "No transactions found",

    columns: {
      transaction_id: "Transaction ID",
      origin_product_number: "Origin Prod. N°",
      destination_product_number: "Destination Prod. N°",
      token: "Token",
      value: "Value",
      type: "Type",
      status: "Status",
      branch: "Branch",
      date: "Date",
    },
  },
};

export type Language = typeof language_en;

export default language_en;
