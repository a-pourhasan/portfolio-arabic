import Grid from "@mui/material/Grid";

const SidebarContainer = ({children}) => {
    return (
        <Grid item
              xs={0}
              sm={0}
              md={3}
              lg={2}
              xl={2}
              sx={{
                  display: {xs: "none", md: "block"},
                  backgroundColor: "main.primary",
                  height: "100vh",
                  overflowY: "auto",
                  overflowX: "hidden",
                  zIndex: 1,
                  scrollbarWidth: "none",
              }}>
            {children}
        </Grid>
    )
}

export default SidebarContainer;