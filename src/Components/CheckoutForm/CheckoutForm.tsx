import { useContext, useState, type FC } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { api } from "../../Services/api";
import { Context } from "../../Context/ProductContext";
import type { ProductContextState } from "../../Types/Product";
import type { Receipt } from "../../Types/Receipt";

const Container = styled.div`
    width: 300px;
    display: flex;
    flex-direction: column;
    padding: 15px;
    box-shadow: 0 0 10px 3px rgba(0, 0, 0, 0.2);
    background-color: ${(props) => props.theme.body};
`;

const Title = styled.h3`
    border-bottom: 1px solid ${(props) => props.theme.border};
    padding-bottom: 10px;
`;

const Button = styled.button`
    width: 100%;
    padding: 15px;
    margin-top: 10px;
    border: none;
    background-color: #047d40;
    color: white;
    font-size: 18px;
    cursor: pointer;

    &:disabled {
        background-color: gray;
        cursor: not-allowed;
    }
`;

const ErrorMessage = styled.p`
    color: #d32f2f;
    font-weight: bold;
`;

const CheckoutForm: FC = () => {
    const { products, removeAllProductsFromCart } = useContext(Context) as ProductContextState;
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();

    const userId: number = Number(localStorage.getItem("curUserI"));
    const logged: string | null = localStorage.getItem("curUserL");

    const createReceipt = async () => {
        setLoading(true);
        try {
            const { data } = await api.post<Receipt>("/receipts", {
                userId,
                items: products.map((product) => ({
                    productId: product.productId,
                    quantity: product.amount,
                })),
            });
            return data;
        } catch (e) {
            if (e && typeof e === "object" && "response" in e) {
                const axiosError = e as { response?: { data?: { message?: string } } };
                setError(axiosError.response?.data?.message ?? "No se pudo procesar la compra");
            } else {
                setError("No se pudo procesar la compra");
            }
            return null;
        } finally {
            setLoading(false);
        }
    };

    const navigateToSuccess = async () => {
        if (logged !== "true") {
            navigate("/login");
            return;
        }
        const receipt = await createReceipt();
        if (receipt) {
            removeAllProductsFromCart();
            navigate("/success");
        }
    };

    return (
        <Container>
            <Title>Finalizar compra</Title>
            {error && <ErrorMessage>{error}</ErrorMessage>}
            <Button onClick={navigateToSuccess} disabled={loading || products.length === 0}>
                {loading ? "Procesando..." : "Confirmar compra"}
            </Button>
        </Container>
    );
};

export default CheckoutForm;
