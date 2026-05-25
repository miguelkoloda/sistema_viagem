import { Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

type BackToDashboardButtonProps = {
    label?: string;
    to?: string;
};

export function BackToDashboardButton({
    label = "Voltar",
    to = "/dashboard",
}: BackToDashboardButtonProps) {
    const navigate = useNavigate();

    return (
        <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(to)}
            sx={{
                borderRadius: 3,
                px: 3,
                py: 1,
                fontWeight: 700,
                textTransform: "none",
                backgroundColor: "rgba(255, 255, 255, 0.7)",
                borderColor: "rgba(15, 23, 42, 0.2)",
                color: "text.primary",

                "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    borderColor: "primary.main",
                },
            }}
        >
            {label}
        </Button>
    );
}