import { useContext, useEffect, useState, type FC } from "react";
import styled from "styled-components";
import { api } from "../../Services/api";
import { Context } from "../../Context/UserContext";
import type { UserContextState } from "../../Types/User";
import type { Receipt } from "../../Types/Receipt";
import ReceiptCard from "../ReceiptCard/ReceiptCard";
import NoPastOrder from "../NoPastOrder/NoPastOrder";

const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30px;
`;

const PastOrders: FC = () => {
    const { currentUser } = useContext(Context) as UserContextState;
    const [receiptData, setReceiptData] = useState<Receipt[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        async function getReceipts() {
            try {
                const { data } = await api.get<Receipt[]>(`/receipts/user/${currentUser.userId}`);
                setReceiptData(data);
            } catch (error) {
                console.error("No se pudieron cargar los pedidos", error);
            } finally {
                setLoading(false);
            }
        }
        if (currentUser.userId) {
            getReceipts();
        }
    }, [currentUser.userId]);

    if (loading) {
        return <Container>Cargando pedidos...</Container>;
    }

    if (receiptData.length === 0) {
        return <NoPastOrder />;
    }

    return (
        <Container>
            {receiptData.map((receipt) => (
                <ReceiptCard receipt={receipt} key={receipt.receiptId} />
            ))}
        </Container>
    );
};

export default PastOrders;
