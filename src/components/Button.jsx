/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const color ={
    error: "red",
    warning: "orange",
    info: "yellow",
    success: "green",
    text: "black",
};

const base = css`
    font-family: "Poppins", sans-serif;
    font-size: 16px;
    font-weight: 600;
    padding: 12px 24px;
    border-radius: 999px;
    border: 2px solid transparent;
    cursor: pointer;
    &:hover{
    transform: scale(0.95);
    }
`;

const variants = {
    primary: css`background-color: ${color.error};`,
    secondary: css`background-color: ${color.warning}`
}

function Button({ text, variant = "primary"}) {
    return (
        <button css={[base, variants[variant]]}>
            {text}
        </button>
    )
}

export default Button;
