import {Badge, Box, Chip, Divider, LinearProgress, Typography} from "@mui/material";

const Skill = ({name, icon, color, color2, value}) => {
    return (
        <>
            <Divider textAlign="right" sx={{
                "&::before,&::after": {
                    borderColor: "box",
                    borderTopWidth: 1,
                },
                mt: 1.5,
                mb: 0.5,
            }}>
                <Chip icon={
                    <Box component="img" src={icon}
                         sx={{height: 30}} />
                } label={name} sx={{
                    color: "text.primary",
                    backgroundColor: "box",
                    p: 3
                }} />
            </Divider>
            <Box sx={{display: "flex", alignItems: "center", px: 3}}>
                <Box sx={{minWidth: 35}}>
                    <Typography variant="body2">
                        <Badge variant="standard"
                               badgeContent={`${Math.round(value)}%`}
                               sx={{
                                   '& .MuiBadge-badge': {
                                       backgroundColor: `${color}`,
                                       color: "#111111",
                                       fontSize: 14,
                                       alignContent: "flex-end",
                                   },
                               }} />
                    </Typography>
                </Box>
                <Box sx={{width: "100%", mr: 1}}>
                    <LinearProgress variant="determinate" value={value}
                                    sx={{
                                        height: 10,
                                        borderRadius: 2,
                                        backgroundColor: `${color2}`,
                                        "& .MuiLinearProgress-bar": {
                                            backgroundColor: `${color}`
                                        },
                                    }} />
                </Box>
            </Box>
        </>
    )
}

export default Skill;