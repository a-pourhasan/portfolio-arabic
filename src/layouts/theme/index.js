import {createTheme} from "@mui/material/styles";

export const darkTheme = createTheme({
    direction: "rtl",
    palette: {
        mode: 'dark',
        main: {
            primary: "#3A0CA3",
            secondary: "#7209B7",
        },
        background: {
            default: "#4361EE",
            primary: "#4CC9F0",
            secondary: "#3A0CA3",
        },
        text: {
            primary: "#ffffff",
            secondary: "#111111",
            tertiary: "#8e8e8e",
        },
        divider: {
            primary: "#ffffff",
            secondary: "#F72585"
        },
        action: {
            default: "#F72585",
            hover: "#d3196f"
        },
        box: "#565656",
    },
    typography: {
        fontFamily: "yekanBakh-bold, snapp, samim, vazirmatn, vazir, roboto",
        button: {
            fontFamily: "yekanBakh-bold, vazirmatn"
        },
    },
    components: {
        MuiTypography: {
            styleOverrides: {
                root: {
                    color: "#ffffff",
                }
            }
        },
        MuiTab: {
            styleOverrides: {
                root: {
                    fontFamily: "yekanBakh-bold",
                    color: "#ffffff",
                    backgroundColor: "#7209B7",
                    borderRadius: 4,
                    margin: "3px 10px",
                    minHeight: 50,
                    "&.Mui-selected": {
                        color: "#F72585"
                    },
                },
            }
        },
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    width: 300,
                    backgroundColor: "#3A0CA3",
                }
            }
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#ffffff",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#F72585",
                    },

                    "& .MuiInputAdornment-root svg": {
                        color: "#ffffff",
                    },
                    "&.Mui-focused .MuiInputAdornment-root svg": {
                        color: "#F72585",
                    },
                },
            },
        },
        MuiInputLabel: {
            styleOverrides: {
                root: {
                    color: "#ffffff",
                    "&.Mui-focused": {
                        color: "#F72585",
                    },
                },
            },
        },
    }
});

export const lightTheme = createTheme({
    direction: "rtl",
    palette: {
        mode: 'light',
        main: {
            primary: "#4361EE",
            secondary: "#7209B7",
        },
        background: {
            default: "#4361EE",
            primary: "#4CC9F0",
            secondary: "#3A0CA3",
        },
        text: {
            primary: "#111111",
            secondary: "#ffffff",
            tertiary: "#8e8e8e",
        },
        divider: {
            primary: "#ffffff",
            secondary: "#F72585"
        },
        action: {
            default: "#F72585",
            hover: "#d3196f"
        },
        box: "#ffffff",
    },
    typography: {
        fontFamily: "yekanBakh-bold, snapp, samim, vazirmatn, vazir, roboto",
        button: {
            fontFamily: "yekanBakh-bold, vazirmatn"
        },
    },
    components: {
        MuiTypography: {
            styleOverrides: {
                root: {
                    color: "#ffffff",
                }
            }
        },
        MuiTab: {
            styleOverrides: {
                root: {
                    fontFamily: "yekanBakh-bold",
                    color: "#7209B7",
                    backgroundColor: "#eeeeee",
                    borderRadius: 4,
                    margin: "3px 10px",
                    minHeight: 50,
                    "&.Mui-selected": {
                        color: "#F72585"
                    },
                },
            }
        },
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    width: 300,
                    backgroundColor: "#ffffff",
                    borderLeft: "1px solid #e0e0e0"
                }
            }
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#111111",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#F72585",
                    },

                    "& .MuiInputAdornment-root svg": {
                        color: "#111111",
                    },
                    "&.Mui-focused .MuiInputAdornment-root svg": {
                        color: "#F72585",
                    },
                },
            },
        },
        MuiInputLabel: {
            styleOverrides: {
                root: {
                    color: "#111111",
                    "&.Mui-focused": {
                        color: "#F72585",
                    },
                },
            },
        },
    }
});