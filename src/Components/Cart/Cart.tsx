import { useContext, type FC } from "react";
import styled from "styled-components";
import { Context as ProductContext } from "../../Context/ProductContext";
import type { ProductContextState } from "../../Types/Product";
import CartBalanceCard from "../CartBalanceCard/CartBalanceCard";
import CheckoutForm from "../CheckoutForm/CheckoutForm";
import EmptyCart from "../EmptyCart/EmptyCart";
import CartCard from "../CartCard/CartCard";

const Container = styled.div`
    display: flex;
    background-color: ${(props) => props.theme.background};
    color: ${(props) => props.theme.text};
    justify-content: center;
    padding-block: 50px;
    width: 100vw;
    min-height: calc(100vh - 100px);
`;

const FormWrapper = styled.div`
    margin-right: 50px;
    height: fit-content;
`;

const BalanceWrapper = styled.div``;

const Cart: FC = () => {
    const { products } = useContext(ProductContext) as ProductContextState;

    if (products.length === 0) {
        return <EmptyCart />;
    }

    return (
        <Container>
            <FormWrapper>
                {products.map((product) => (
                    <CartCard product={product} key={product.productId} />
                ))}
            </FormWrapper>
            <BalanceWrapper>
                <CartBalanceCard />
                <CheckoutForm />
            </BalanceWrapper>
        </Container>
    );
};

export default Cart;
