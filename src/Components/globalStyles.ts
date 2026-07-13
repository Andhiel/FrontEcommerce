import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
    * {
        box-sizing: border-box;
        font-family: 'Segoe UI', Arial, sans-serif;
    }
    body {
        margin: 0;
        background: ${({ theme }) => theme.body};
        color: ${({ theme }) => theme.text};
    }
`;
