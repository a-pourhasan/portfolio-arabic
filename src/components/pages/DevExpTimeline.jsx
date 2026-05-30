import {Grow, Typography} from "@mui/material";
import {HomeRepairServiceRounded} from "@mui/icons-material";
import {Timeline, TimelineConnector, TimelineContent, TimelineDot, TimelineItem, TimelineSeparator} from "@mui/lab";

import {devJob} from "../../constants/resume";

const DevExpTimeline = ({loading}) => {
    return (
        <Timeline position="right" sx={{direction: "ltr", mt: 5, pr: 10}}>
            {
                devJob.map((item, index) => (
                    <Grow key={index} in={loading} {...(loading ? {timeout: 1800} : {})}
                          style={{transformOrigin: 'top'}}>
                        <TimelineItem>
                            <TimelineSeparator>
                                <TimelineDot variant="outlined" sx={{backgroundColor: "box"}}>
                                    <HomeRepairServiceRounded sx={{color: "action.default"}} />
                                </TimelineDot>
                                {index !== devJob.length - 1 ?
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
                                    {item.jobTitle}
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

export default DevExpTimeline;
