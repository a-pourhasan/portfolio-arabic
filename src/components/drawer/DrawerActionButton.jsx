import {useContext} from "react";
import {Box, Fab} from "@mui/material";
import {MenuRounded} from "@mui/icons-material";

import MainContext from "../../context";

const DrawerActionButton = () => {
    const {setDrawerOpen} = useContext(MainContext);

    return (
        <>
            <Box sx={{
                position: "absolute",
                display: {
                    xs: "block",
                    sm: "block",
                    md: "none",
                    lg: "none",
                    xl: "none",
                },
            }}>
                <Fab sx={{
                    backgroundColor: "primary.dark", m: 2,
                    "&:hover": {backgroundColor: "primary.main"}
                }}
                     aria-label="Sidebar" size="small"
                     onClick={() => setDrawerOpen(true)}>
                    <MenuRounded sx={{color: "action.default"}} />
                </Fab>
            </Box>
        </>
    )
}

export default DrawerActionButton;