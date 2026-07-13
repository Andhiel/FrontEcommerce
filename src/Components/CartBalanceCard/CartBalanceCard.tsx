import { useContext, type FC } from "react";
import styled, { keyframes } from "styled-components";
import { Context } from "../../Context/ProductContext";
import type { ProductContextState } from "../../Types/Product";

const fadeIn = keyframes`
    0% {opacity: 0;}
    100% {opacity: 100%;}
`;

const Container = styled.div`
    width: 300px;
    display: flex;
    flex-direction: column;
    padding: 5px;
    box-shadow: 0 0 10px 3px rgba(0, 0, 0, 0.2);
    background: white;
    margin-bottom: 50px;
    background-color: ${(props) => props.theme.body};
    animation: ${fadeIn} 1s;
`;

const CartBalance = styled.h3`
    padding: 3px;
    border-bottom: 1px solid ${(props) => props.theme.border};
`;

const Wrapper = styled.div`
    display: flex;
    justify-content: space-between;
    flex-direction: column;
    padding: 10px;
    height: 80%;
`;

const SummaryItem = styled.div`
    display: flex;
    justify-content: space-between;
    margin: 10px 0;
`;

const SummaryItemText = styled.span``;

const SummaryItemPrice = styled.span<{ type?: string }>`
    font-weight: ${(props) => (props.type === "total" ? "600" : "400")};
    font-size: ${(props) => (props.type === "total" ? "22px" : "16px")};
`;

const CartBalanceCard: FC = () => {
    const { products, cartTotal } = useContext(Context) as ProductContextState;

    const totalItems = products.reduce((n, p) => n + p.amount, 0);

    return (
        <Container>
            <CartBalance>Resumen del carrito</CartBalance>
            <Wrapper>
                <SummaryItem>
                    <SummaryItemText>Productos ({totalItems})</SummaryItemText>
                    <SummaryItemPrice>${cartTotal(products).toFixed(2)}</SummaryItemPrice>
                </SummaryItem>
                <SummaryItem>
                    <SummaryItemText>Envio</SummaryItemText>
                    <SummaryItemPrice>Gratis</SummaryItemPrice>
                </SummaryItem>
                <SummaryItem>
                    <SummaryItemText>Total</SummaryItemText>
                    <SummaryItemPrice type="total">${cartTotal(products).toFixed(2)}</SummaryItemPrice>
                </SummaryItem>
            </Wrapper>
        </Container>
    );
};

export default CartBalanceCard;
