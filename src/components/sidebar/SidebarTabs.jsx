import {useContext} from "react";
import {Tab, Tabs} from "@mui/material";

import MainContext from "../../context";
import {tabsData} from "../../constants/tabsData";

const SidebarTabs = () => {
    const {pageNumber, handlePageNumber, setDrawerOpen} = useContext(MainContext);
    const data = tabsData();

    return (
        <>
            <Tabs orientation="vertical" variant="scrollable" scrollButtons="auto"
                  allowScrollButtonsMobile value={pageNumber} onChange={handlePageNumber}>

                {
                    data.map((tab, index) => (
                        <Tab key={index}
                             label={tab.label}
                             icon={tab.icon}
                             iconPosition="start"
                             onClick={() => setDrawerOpen(false)} {...tab} />
                    ))
                }
            </Tabs>
        </>
    )
}

export default SidebarTabs
