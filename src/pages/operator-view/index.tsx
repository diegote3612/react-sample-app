import DynamicForm from "./components/DynamicForm";
// import Title from "./components/Title";

import useOperatorView from "./hooks/useOperatorView";

const OperatorViewPage = () => {
  const { loadingView, viewData, styleConfig } = useOperatorView();

  return (
    <div>
      {/* <Title loadingView={loadingView} viewData={viewData} /> */}
      <DynamicForm
        loadingView={loadingView}
        viewData={viewData}
        styleConfig={styleConfig}
      />
    </div>
  );
};

export default OperatorViewPage;
