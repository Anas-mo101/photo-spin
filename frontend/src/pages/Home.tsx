import React from "react";

import {
  Tab,
  TabList,
  TabGroup,
  TabPanels,
} from "@tremor/react";
import Spinner from "../components/Spinner";
import Admins from "../components/Admins";
import Products from "../components/Products";
import Categories from "../components/Categories";

const Home: React.FC = () => {
  return (
    <TabGroup className="mt-6">
      <TabList>
        <Tab> Admins </Tab>
        <Tab> Categories </Tab>
        <Tab> Products </Tab>
      </TabList>
      <TabPanels>
        <Admins/>
        <Categories/>
        <Products/>
      </TabPanels>
    </TabGroup>
  );
};

export default Home;
