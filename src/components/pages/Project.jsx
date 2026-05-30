import Grid from "@mui/material/Grid";
import {Card, CardActionArea, CardContent, CardMedia, Divider, Typography, Zoom} from "@mui/material";

const Project = ({loading, img, title, context, loadingTime}) => {
    return (
        <Zoom in={loading} {...({loading} ? {timeout: 800} : {})}
              style={{transitionDelay: {loading} ? loadingTime : '0ms'}}>
            <Grid item xs={12} sm={12} md={6} lg={3} xl={3}>
                <Card sx={{minHeight: "500px", backgroundColor: "box"}}>
                    <CardActionArea>
                        <CardMedia
                            component="img"
                            height="350"
                            image={img}
                            alt={title}
                        />
                        <Divider />
                        <CardContent>
                            <Typography variant="h6"
                                        component="div"
                                        color="text.primary"
                                        sx={{mb: 1}}>
                                {title}
                            </Typography>
                            <Typography variant="body2"
                                        color="text.primary"
                                        textAlign="left">
                                {context}
                            </Typography>
                        </CardContent>
                    </CardActionArea>
                </Card>
            </Grid>
        </Zoom>
    )
}

export default Project;