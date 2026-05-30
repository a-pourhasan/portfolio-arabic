import {Chip, Divider, Typography} from "@mui/material";
import {HomeRepairServiceRounded, SchoolRounded} from "@mui/icons-material";

const ResumeDivider = ({fallback, icon}) => {
    return (
        <Divider sx={{
            '&::before, &::after': {
                borderColor: "box",
                borderTopWidth: 2,
            },
        }}>
            <Chip
                icon={
                    icon === "job" ? (
                        <HomeRepairServiceRounded style={{color: "#F72585"}} />
                    ) : (
                        <SchoolRounded style={{color: "#F72585"}} />
                    )
                }
                sx={{
                    p: 3,
                    backgroundColor: "box",
                }}
                label={
                    <Typography variant="body1" color="text.primary"
                                sx={{textAlign: "center"}}>
                        {fallback}
                    </Typography>
                } />
        </Divider>
    )
}

export default ResumeDivider;