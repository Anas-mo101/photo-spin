import React, { useEffect, useState } from "react";

import {
  TabGroup,
  TabPanels,
} from "@tremor/react";
import Admins from "../components/Admins";
import Products from "../components/Products";
import Categories from "../components/Categories";
import { useQuery } from "../utils/useQuery";
import { TabNavigation, TabNavigationLink } from "../components/BaseTabs";

const Home: React.FC = () => {
  const [tab, setTab] = useState<number>(1);
  const query = useQuery();

  // Sync tab state with URL query
  useEffect(() => {
    const tabQueryValue = query.get("t");
    const tabValue = tabQueryValue ? parseInt(tabQueryValue, 10) : 1;

    setTab(tabValue);
  }, []);

  return (
    <TabGroup className="mt-6">
      <TabNavigation>
        <TabNavigationLink href="/?t=1" active={tab === 1}> Admins </TabNavigationLink>
        <TabNavigationLink href="/?t=2" active={tab === 2}> Categories </TabNavigationLink>
        <TabNavigationLink href="/?t=3" active={tab === 3}> Products </TabNavigationLink>
      </TabNavigation>
      <TabPanels>
        {(() => {
          switch (tab) {
            case 1: return (<Admins />);
            case 2: return (<Categories />);
            case 3: return (<Products />);
          }
        })()}
      </TabPanels>
    </TabGroup>
  );
};


export default Home;
