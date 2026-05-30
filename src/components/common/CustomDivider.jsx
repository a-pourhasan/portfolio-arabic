import {Divider} from "@mui/material";

const CustomDivider = ({context}) => {
    return(
        <Divider sx={{
            my: 2, mx: 14, '&::before, &::after': {
                borderColor: "divider.secondary",
                borderTopWidth: 2,
            },
            color: "divider.primary",
            fontFamily: "yekanBakh-bold",
            fontSize: 22
        }}>
            {context}
        </Divider>
    )
}

export default CustomDivider;