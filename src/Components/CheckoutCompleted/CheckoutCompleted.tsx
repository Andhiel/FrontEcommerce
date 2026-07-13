import type { FC } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlineOutlined";

const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: calc(100vh - 100px);
    background-color: ${(props) => props.theme.background};
    color: ${(props) => props.theme.text};
`;

const Title = styled.h1`
    margin-top: 20px;
`;

const Button = styled.button`
    margin-top: 20px;
    padding: 12px 24px;
    border: none;
    background-color: #047d40;
    color: white;
    font-size: 18px;
    cursor: pointer;
`;

const CheckoutCompleted: FC = () => {
    const navigate = useNavigate();

    return (
        <Container>
            <CheckCircleOutlineIcon style={{ fontSize: "5em", color: "#047d40" }} />
            <Title>¡Compra realizada con exito!</Title>
            <p>Puedes revisar el detalle de tu pedido en tu perfil.</p>
            <Button onClick={() => navigate("/profile")}>Ver mis pedidos</Button>
        </Container>
    );
};

export default CheckoutCompleted;
