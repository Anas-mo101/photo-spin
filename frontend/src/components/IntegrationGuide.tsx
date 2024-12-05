import React from "react";
import { IProduct } from "../interface";

interface IntegrationGuideProps {
  product: IProduct | null;
}

const IntegrationGuide: React.FC<IntegrationGuideProps> = ({ product }) => {
  if (!product || !product.exteriorImages || !product.interiorImages) {
    return <> </>;
  }

  const integrationLink = process.env.REACT_APP_BACKEND_URL + "/view.html?pid=" + product.id;
  const integrationIframe = () => `<iframe src="${integrationLink}" style="width:500px; height:500px"></iframe>`;

  return (
    <div className="sm:mx-auto mb-4 w-11/12">
      <div className="mt-6">
        <h4 className="mt-6 mb-2 text-tremor-default font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
          Integrating Spin
        </h4>

        <div className="flex justify-between items-center">
          <p className="text-tremor-default leading-6 text-tremor-content dark:text-dark-tremor-content"> Using Link </p>
          <input
            type="text"
            disabled
            value={integrationLink}
            className="block w-10/12 px-4 py-2 mt-2 text-blue-700 bg-white border border-slate-800 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-40"
          />
        </div>
        <div className="flex justify-between items-center">
          <p className="text-tremor-default leading-6 text-tremor-content dark:text-dark-tremor-content"> Using Iframe </p>
          <input
            type="text"
            disabled
            value={integrationIframe()}
            className="block w-10/12 px-4 py-2 mt-2 text-blue-700 bg-white border border-slate-800 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-40"
          />
        </div>
      </div>
    </div>
  );
};

export default IntegrationGuide;
