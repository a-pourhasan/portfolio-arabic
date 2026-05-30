import {Grow, Typography} from "@mui/material";
import {SchoolRounded} from "@mui/icons-material";
import {Timeline, TimelineConnector, TimelineContent, TimelineDot, TimelineItem, TimelineSeparator} from "@mui/lab";

import {devEdu} from "../../constants/resume";

const DevEduTimeline = ({loading}) => {
    return (
        <Timeline position="right" sx={{direction: "ltr", mt: 5, pr: 10}}>
            {
                devEdu.map((item, index) => (
                    <Grow key={index} in={loading} {...(loading ? {timeout: 900} : {})}
                          style={{transformOrigin: 'top'}}>
                        <TimelineItem>
                            <TimelineSeparator>
                                <TimelineDot variant="outlined" sx={{backgroundColor: "box"}}>
                                    <SchoolRounded sx={{color: "action.default"}} />
                                </TimelineDot>
                                {index !== devEdu.length - 1 ?
                                    <TimelineConnector sx={{
                                        height: "80px",
                                        backgroundColor: "box",
                                    }} /> : null
                                }
                            </TimelineSeparator>
                            <TimelineContent>
                                <Typography variant="caption" color="action.default" fontSize="0.85rem">
                                    {item.year}
                                </Typography>
                                <Typography variant="body1">
                                    {item.cert}
                                </Typography>
                                <Typography variant="body2">
                                    {item.major}
                                </Typography>
                                <Typography variant="body2">
                                    {item.place}
                                </Typography>
                            </TimelineContent>
                        </TimelineItem>
                    </Grow>
                ))
            }
        </Timeline>
    )
}

export default DevEduTimeline;