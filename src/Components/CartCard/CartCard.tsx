import { useContext, type FC } from "react";
import styled from "styled-components";
import { Context } from "../../Context/ProductContext";
import type { Product, ProductContextState } from "../../Types/Product";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

const Container = styled.div`
    width: 100%;
    border-bottom: 1px solid ${(props) => props.theme.border};
    background-color: ${(props) => props.theme.body};
`;

const Wrapper = styled.div`
    display: flex;
    align-items: center;
    align-content: flex-end;
    margin: 10px;
    width: 100%;
    padding-inline: 20px;
`;

const DescriptionWrapper = styled.div`
    display: flex;
    flex-direction: column;
    flex: 2;
`;

const ImageContainer = styled.div`
    height: 80px;
    flex: 1;
`;

const Image = styled.img`
    height: 100%;
    object-fit: contain;
`;

const ProductName = styled.p`
    font-weight: bold;
`;

const PriceDetail = styled.div`
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const ProductAmountContainer = styled.div`
    display: flex;
    align-items: center;
    flex-direction: column;
`;

const ProductAmount = styled.div`
    font-size: 20px;
    margin: 5px;
`;

const ProductPrice = styled.div`
    flex: 1;
    font-size: 20px;
    font-weight: 600;
    text-align: right;
`;

interface CartCardProps {
    product: Product;
}

const CartCard: FC<CartCardProps> = ({ product }) => {
    const { removeProductFromCart, updateAmount } = useContext(Context) as ProductContextState;

    return (
        <Container>
            <Wrapper>
                <ImageContainer>
                    <Image src={product.imageUrl} alt={product.name} />
                </ImageContainer>
                <DescriptionWrapper>
                    <ProductName>{product.name}</ProductName>
                    <span>{product.description}</span>
                </DescriptionWrapper>
                <PriceDetail>
                    <ProductAmountContainer>
                        <ArrowDropUpIcon
                            style={{ cursor: "pointer" }}
                            onClick={() => updateAmount(product.productId, product.amount + 1)}
                        />
                        <ProductAmount>{product.amount}</ProductAmount>
                        <ArrowDropDownIcon
                            style={{ cursor: "pointer" }}
                            onClick={() => updateAmount(product.productId, product.amount - 1)}
                        />
                    </ProductAmountContainer>
                </PriceDetail>
                <ProductPrice>${(product.price * product.amount).toFixed(2)}</ProductPrice>
                <DeleteOutlineIcon
                    style={{ cursor: "pointer", marginLeft: 10 }}
                    onClick={() => removeProductFromCart(product.productId)}
                />
            </Wrapper>
        </Container>
    );
};

export default CartCard;
