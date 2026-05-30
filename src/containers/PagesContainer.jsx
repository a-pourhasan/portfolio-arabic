import {useEffect, useState} from "react";

import Grid from "@mui/material/Grid";
import {useTheme} from "@mui/material/styles";
import Particles, {initParticlesEngine} from "@tsparticles/react";
import {loadSlim} from "@tsparticles/slim"

import {bubbles} from "../constants/particles";

const PagesContainer = ({children}) => {
    const theme = useTheme();
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    const particlesLoaded = (container) => {
        //console.log(container);
    };

    return (
        <Grid item
            xs={12}
            sm={12}
            md={9}
            lg={10}
            xl={10}
            sx={{backgroundColor: "background.default"}}>

            {init && <Particles
                id="tsparticles"
                particlesLoaded={particlesLoaded}
                options={bubbles(theme)}
                style={{zIndex: 0}} />
            }

            {children}
        </Grid>
    )
}

export default PagesContainer;