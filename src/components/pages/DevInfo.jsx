import {Box, Typography} from "@mui/material";
import {KeyboardArrowLeftRounded} from "@mui/icons-material";

const DevInfo = ({info, infoValue}) => {
    return (
        <Box dir="rtl">
            <KeyboardArrowLeftRounded sx={{
                verticalAlign: "bottom",
                color: "action.default",
                display: "inline-block"
            }} />

            <Typography variant="body1"
                        color="text.tertiary"
                        sx={{mt: 2, display: "inline-block"}}>
                {info} :
                <Typography sx={{
                    display: "inline-block",
                    mx: 1,
                }}>
                    {infoValue}
                </Typography>
            </Typography>
        </Box>
    )
}

export default DevInfo;