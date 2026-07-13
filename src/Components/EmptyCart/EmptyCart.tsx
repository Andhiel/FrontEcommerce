import type { FC } from "react";
import styled, { keyframes } from "styled-components";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";
import { useNavigate } from "react-router-dom";

const fadeIn = keyframes`
    0% {opacity: 0;}
    100% {opacity: 100%;}
`;

const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 30vh;
    margin-top: 100px;
    animation: ${fadeIn} 1s;
`;

const EmptyTitle = styled.div`
    flex: 1;
    font-size: 1.5em;
`;

const SignIn = styled.div`
    text-align: center;
    margin-right: 10px;
`;

const ButtonWrapper = styled.div`
    text-align: center;
`;

const Button = styled.button`
    width: 200px;
    border: none;
    background: #b56464;
    color: white;
    padding: 12px;
    cursor: pointer;
`;

const EmptyCart: FC = () => {
    const navigate = useNavigate();

    return (
        <Container>
            <EmptyTitle>
                <ShoppingCartOutlined style={{ fontSize: "3em" }} />
            </EmptyTitle>
            <SignIn>Tu carrito esta vacio</SignIn>
            <ButtonWrapper>
                <Button onClick={() => navigate("/shop")}>Ir a la tienda</Button>
            </ButtonWrapper>
        </Container>
    );
};

export default EmptyCart;
