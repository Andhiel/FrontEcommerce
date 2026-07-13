import type { FC } from "react";
import styled, { keyframes } from "styled-components";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";

const slideInFromRight = keyframes`
    0% {transform: translateX(100%); opacity: 0;}
    100% {transform: translateX(0px); opacity: 100%;}
`;

const slideInFromLeft = keyframes`
    0% {transform: translateX(-20%); opacity: 0;}
    100% {transform: translateX(0px); opacity: 100%;}
`;

const Container = styled.div`
    height: 50px;
    border-top: 2px solid ${(props) => props.theme.border};
    z-index: 2;
    background-color: ${(props) => props.theme.body};
    color: ${(props) => props.theme.text};
`;

const Wrapper = styled.div`
    height: 100%;
    padding: 10px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const Left = styled.div`
    flex: 1;
    display: flex;
    align-items: center;
    font-size: 12px;
    animation: ${slideInFromLeft} 1s;
`;

const Right = styled.div`
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    font-size: 12px;
    gap: 6px;
    animation: ${slideInFromRight} 1s;
`;

const Footer: FC = () => {
    return (
        <Container>
            <Wrapper>
                <Left>© {new Date().getFullYear()} Compucoltis. Todos los derechos reservados.</Left>
                <Right>
                    <LocalPhoneIcon style={{ fontSize: 16 }} />
                    +593 999 999 999
                </Right>
            </Wrapper>
        </Container>
    );
};

export default Footer;
