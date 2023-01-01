import { Container, SxProps } from "@mui/material";
import { FunctionComponent, PropsWithChildren } from "react";

type ContentContainerProps = {
    sx?: SxProps
}

export const ContentContainer: FunctionComponent<PropsWithChildren<ContentContainerProps>> = ({ children, sx }) => {
    return (
        <Container sx={{ mt: 5, mb: 5 }}>
            {children}
        </Container>
    )
}