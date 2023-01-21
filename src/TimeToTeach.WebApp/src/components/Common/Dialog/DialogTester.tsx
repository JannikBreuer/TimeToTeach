import { Box } from "@mui/material";
import { createElement } from "react";
import { useDialog } from "../../../providers/DialogContext";

export const DialogTester = () => {
    const { dialog } = useDialog();

    return (
        <Box>
            {dialog && createElement(dialog.modalComponent, dialog.params, null)}
        </Box>
    )
};
