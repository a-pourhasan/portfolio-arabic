import {useEffect, useState} from "react";

import Grid from "@mui/material/Grid";

import {Skill} from "./index";
import {devSkills} from "../../constants/skills";

const Skills = () => {
    const [javascript, setJavascript] = useState(0);
    const [html, setHtml] = useState(0);
    const [css, setCss] = useState(0);
    const [react, setReact] = useState(0);
    const [git, setGit] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setHtml((oldProgress) => {
                const diff = Math.random() * 10;
                return Math.min(oldProgress + diff, 95);
            });

            setCss((oldProgress) => {
                const diff = Math.random() * 10;
                return Math.min(oldProgress + diff, 80);
            });

            setJavascript((oldProgress) => {
                const diff = Math.random() * 10;
                return Math.min(oldProgress + diff, 75);
            });

            setReact((oldProgress) => {
                const diff = Math.random() * 10;
                return Math.min(oldProgress + diff, 45);
            });

            setGit((oldProgress) => {
                const diff = Math.random() * 10;
                return Math.min(oldProgress + diff, 50);
            });
        }, 100);

        return () => {
            clearInterval(timer);
        }
    }, []);

    const {htmlSkill, cssSkill, jsSkill, reactSkill, gitSkill} = devSkills;

    return(
        <Grid container>
            <Grid sx={{width: 1, mt: 1, px: 2}}>
                <Skill name={htmlSkill.name}
                       icon={htmlSkill.icon}
                       color={htmlSkill.color}
                       color2={htmlSkill.color2}
                       value={html} />
                <Skill name={cssSkill.name}
                       icon={cssSkill.icon}
                       color={cssSkill.color}
                       color2={cssSkill.color2}
                       value={css} />
                <Skill name={jsSkill.name}
                       icon={jsSkill.icon}
                       color={jsSkill.color}
                       color2={jsSkill.color2}
                       value={javascript} />
                <Skill name={reactSkill.name}
                       icon={reactSkill.icon}
                       color={reactSkill.color}
                       color2={reactSkill.color2}
                       value={react} />
                <Skill name={gitSkill.name}
                       icon={gitSkill.icon}
                       color={gitSkill.color}
                       color2={gitSkill.color2}
                       value={git} />
            </Grid>
        </Grid>
    )
}

export default Skills;