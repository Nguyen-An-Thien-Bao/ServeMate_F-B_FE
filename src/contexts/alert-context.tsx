import { Snackbar, Alert as MuiAlert, IconButton, type AlertProps } from "@mui/material";
import { X } from "lucide-react";
import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type AlertSeverity = AlertProps['severity'];

export interface Alert {
    id: string;
    message: string;
    severity: AlertSeverity;
    duration?: number;
}

interface AlertContextType {
    showAlert: (message: string, severity?: AlertSeverity, duration?: number) => void;
    showSuccess: (message: string, duration?: number) => void;
    showError: (message: string, duration?: number) => void;
    showWarning: (message: string, duration?: number) => void;
    showInfo: (message: string, duration?: number) => void;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const useAlert = () => {
    const context = useContext(AlertContext);
    if (!context) {
        throw new Error("useAlert must be used within AlertProvider");
    }
    return context;
};

interface AlertProviderProps {
    children: ReactNode;
}

export function AlertProvider({ children }: AlertProviderProps) {
    const [_alerts, setAlerts] = useState<Alert[]>([]);
    const [open, setOpen] = useState(false);
    const [currentAlert, setCurrentAlert] = useState<Alert | null>(null);

    const showAlert = useCallback(
        (message: string, severity: AlertSeverity = "info", duration: number = 3000) => {
            const id = `alert-${Date.now()}-${Math.random()}`;
            const alert: Alert = {
                id,
                message,
                severity,
                duration,
            };

            setAlerts((prev) => [...prev, alert]);
            
            // If no alert is currently showing, show this one
            if (!currentAlert) {
                setCurrentAlert(alert);
                setOpen(true);
            }
        },
        [currentAlert]
    );

    const showSuccess = useCallback(
        (message: string, duration?: number) => {
            showAlert(message, "success", duration);
        },
        [showAlert]
    );

    const showError = useCallback(
        (message: string, duration?: number) => {
            showAlert(message, "error", duration);
        },
        [showAlert]
    );

    const showWarning = useCallback(
        (message: string, duration?: number) => {
            showAlert(message, "warning", duration);
        },
        [showAlert]
    );

    const showInfo = useCallback(
        (message: string, duration?: number) => {
            showAlert(message, "info", duration);
        },
        [showAlert]
    );

    const handleClose = useCallback(
        (_event?: React.SyntheticEvent | Event, reason?: string) => {
            if (reason === "clickaway") {
                return;
            }

            setOpen(false);
            
            // After closing, show next alert if available
            setTimeout(() => {
                setAlerts((prev) => {
                    const remaining = prev.slice(1);
                    if (remaining.length > 0) {
                        setCurrentAlert(remaining[0]);
                        setOpen(true);
                    } else {
                        setCurrentAlert(null);
                    }
                    return remaining;
                });
            }, 300);
        },
        []
    );

    const value: AlertContextType = {
        showAlert,
        showSuccess,
        showError,
        showWarning,
        showInfo,
    };

    return (
        <AlertContext.Provider value={value}>
            {children}
            <Snackbar
                open={open}
                autoHideDuration={currentAlert?.duration || 6000}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                sx={{
                    "& .MuiSnackbar-root": {
                        bottom: "24px !important",
                        right: "24px !important",
                    },
                }}
            >
                <MuiAlert
                    onClose={handleClose}
                    severity={currentAlert?.severity || "info"}
                    variant="outlined"
                    sx={{
                        width: "100%",
                        minWidth: "300px",
                        maxWidth: "500px",
                        backgroundColor: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        padding: "12px 16px",
                        borderColor: (theme) => {
                            const severity = currentAlert?.severity || "info";
                            if (severity === "success") return theme.palette.success.main;
                            if (severity === "error") return theme.palette.error.main;
                            if (severity === "warning") return theme.palette.warning.main;
                            return theme.palette.info.main;
                        },
                        "& .MuiAlert-icon": {
                            fontSize: "20px",
                            marginRight: "12px",
                            marginTop: 0,
                            marginBottom: 0,
                            display: "flex",
                            alignItems: "center",
                            alignSelf: "center",
                            color: (theme) => {
                                const severity = currentAlert?.severity || "info";
                                if (severity === "success") return theme.palette.success.main;
                                if (severity === "error") return theme.palette.error.main;
                                if (severity === "warning") return theme.palette.warning.main;
                                return theme.palette.info.main;
                            },
                        },
                        "& .MuiAlert-message": {
                            fontSize: "16px",
                            lineHeight: "24px",
                            fontFamily: "var(--font-notosanjp)",
                            fontWeight: 400,
                            color: "var(--color-text-black-high)",
                            display: "flex",
                            alignItems: "center",
                            flex: 1,
                            padding: 0,
                        },
                        "& .MuiAlert-action": {
                            display: "flex",
                            alignItems: "center",
                            alignSelf: "center",
                            padding: 0,
                            marginLeft: "8px",
                        },
                    }}
                    action={
                        <IconButton
                            aria-label="close"
                            color="inherit"
                            size="small"
                            onClick={handleClose}
                            sx={{ 
                                padding: "4px",
                                color: "var(--color-text-black-high)",
                                "&:hover": {
                                    backgroundColor: "var(--color-fill-black-primary)",
                                },
                            }}
                        >
                            <X size={16} />
                        </IconButton>
                    }
                >
                    <span className="typo-body-large">{currentAlert?.message}</span>
                </MuiAlert>
            </Snackbar>
        </AlertContext.Provider>
    );
}

