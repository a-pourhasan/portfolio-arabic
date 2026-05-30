export const bubbles = (theme) => ({
    fpsLimit: 60,
    fullScreen: { enable: true },

    background: {
        color: theme.palette.mode === "light" ? "#4361EE" : "#173ed8"
    },

    particles: {
        number: { value: 50 },
        shape: { type: "circle" },
        opacity: { value: 0.5 },
        size: {
            value: 400,
            random: { enable: true, minimumValue: 200 }
        },
        move: {
            enable: true,
            speed: 10,
            direction: "top",
            outModes: { default: "out" }
        },
        life: { count: 0 },

        color: {
            value:
                theme.palette.mode === "light"
                    ? [
                        "#7209B7",
                        "#4361EE",
                        "#3A0CA3",
                        "#F72585",
                    ]
                    : [
                        "#3A0CA3",
                        "#7209B7",
                        "#173ed8"
                    ]
        }
    },

    style: { filter: "blur(50px)" },
    detectRetina: true,

    emitters: {
        direction: "top",
        position: { x: 50, y: 150 },
        rate: { delay: 0.2, quantity: 2 },
        size: { width: 100, height: 0 }
    }
});
