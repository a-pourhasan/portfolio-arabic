import {GitHub, Instagram, LinkedIn, WhatsApp} from "@mui/icons-material";
import {Box} from "@mui/material";

const SocialMedia = () => {
    return(
        <Box component="div" sx={{
            m: "7px auto",
            textAlign: "center",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 0.4,
        }}>
            <a href="https://instagram.com/amir.hsph"
               style={{color: "background"}}
               target="_blank"
               rel="noopener noreferrer">
                <Instagram />
            </a>
            <a href="https://wa.me/989120194120"
               style={{color: "background"}}
               target="_blank"
               rel="noopener noreferrer">
                <WhatsApp />
            </a>
            <a href="https://linkedin.com/in/amirhosein-pourhasan-172a7211a"
               style={{color: "background"}}
               target="_blank"
               rel="noopener noreferrer">
                <LinkedIn />
            </a>
            <a href="https://github.com/a-pourhasan"
               style={{color: "background"}}
               target="_blank"
               rel="noopener noreferrer">
                <GitHub />
            </a>
        </Box>
    )
}

export default SocialMedia;