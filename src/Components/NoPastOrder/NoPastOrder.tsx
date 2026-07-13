import type { FC } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";

const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 20px;
`;

const Message = styled.p`
    font-size: 18px;
    margin-top: 10px;
`;

const Button = styled.button`
    margin-top: 15px;
    border: none;
    background-color: #047d40;
    color: white;
    padding: 12px 24px;
    cursor: pointer;
`;

const NoPastOrder: FC = () => {
    const navigate = useNavigate();

    return (
        <Container>
            <Inventory2OutlinedIcon style={{ fontSize: "4em", opacity: 0.6 }} />
            <Message>Aun no tienes pedidos realizados</Message>
            <Button onClick={() => navigate("/shop")}>Ir a la tienda</Button>
        </Container>
    );
};

export default NoPastOrder;
