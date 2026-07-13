import type { FC } from "react";
import styled from "styled-components";
import type { Receipt } from "../../Types/Receipt";

const Container = styled.div`
    width: 500px;
    max-width: 100%;
    margin-bottom: 20px;
    box-shadow: 0 0 10px 3px rgba(0, 0, 0, 0.2);
    background-color: ${(props) => props.theme.body};
`;

const Wrapper = styled.div`
    padding: 15px;
`;

const Header = styled.div`
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid ${(props) => props.theme.border};
    padding-bottom: 10px;
    margin-bottom: 10px;
`;

const Title = styled.h4`
    margin: 0;
`;

const ReceiptDate = styled.span`
    opacity: 0.7;
`;

const ReceiptBody = styled.div``;

const ItemsList = styled.ul`
    list-style-type: none;
    flex: 1;
    padding: 0;
    margin: 0;
`;

const Item = styled.li`
    display: flex;
    justify-content: space-between;
    padding: 4px 0;
`;

const TotalPrice = styled.div`
    text-align: right;
    font-weight: bold;
    font-size: 18px;
    margin-top: 10px;
    border-top: 1px solid ${(props) => props.theme.border};
    padding-top: 10px;
`;

const ReceiptCard: FC<{ receipt: Receipt }> = ({ receipt }) => {
    return (
        <Container>
            <Wrapper>
                <Header>
                    <Title>Recibo #{receipt.receiptId}</Title>
                    <ReceiptDate>{new Date(receipt.createdAt).toLocaleString()}</ReceiptDate>
                </Header>
                <ReceiptBody>
                    <ItemsList>
                        {receipt.items.map((item) => (
                            <Item key={item.productId}>
                                <span>
                                    {item.quantity} x {item.productName}
                                </span>
                                <span>${item.subtotal.toFixed(2)}</span>
                            </Item>
                        ))}
                    </ItemsList>
                    <TotalPrice>Total: ${receipt.total.toFixed(2)}</TotalPrice>
                </ReceiptBody>
            </Wrapper>
        </Container>
    );
};

export default ReceiptCard;
