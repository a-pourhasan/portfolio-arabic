import {Box, Divider} from "@mui/material";
import {SidebarHeader, SidebarFooter, SidebarTabs} from ".";

const SidebarContent = () => {

    return (
        <Box sx={{justifyContent: "center", textAlign: "center", mt: 2}}>

            <SidebarHeader />

            <Divider variant="middle" sx={{mt: 2, mb: 1, borderColor: "divider.secondary"}} />

            <SidebarTabs />

            <Divider variant="middle" sx={{mt: 1, borderColor: "divider.secondary"}} />

            <SidebarFooter />

        </Box>
    )
}

export default SidebarContent;