import { useContext, type FC } from "react";
import styled, { keyframes } from "styled-components";
import { Context } from "../../Context/ProductContext";
import type { Product, ProductContextState } from "../../Types/Product";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";

const slideInAnimation = keyframes`
    0% {transform: translateX(100%);}
    100% {transform: translateX(0px);}
`;

const textAppear = keyframes`
    0% {opacity: 0;}
    100% {opacity: 100%;}
`;

const Container = styled.div`
    width: 250px;
    height: 400px;
    display: flex;
    flex-direction: column;
    margin: 20px;
    padding: 10px;
    align-items: center;
    box-shadow: 0 0 10px 3px rgba(0, 0, 0, .2);
    border-radius: 5px;
    background-color: ${(props) => props.theme.body};
    color: ${(props) => props.theme.text};
    animation: ${slideInAnimation} 1s;
`;

const ImageContainer = styled.div`
    position: relative;
    height: 250px;
    width: 100%;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const Image = styled.img`
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
`;

const InfoContainer = styled.div`
    width: 100%;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    animation: ${textAppear} 1s;
`;

const Name = styled.p`
    font-weight: bold;
    font-size: 16px;
    margin-bottom: 5px;
`;

const Description = styled.p`
    font-size: 13px;
    opacity: 0.8;
    height: 40px;
    overflow: hidden;
`;

const Price = styled.p`
    font-size: 20px;
    font-weight: 600;
`;

const AddButton = styled.button`
    width: 100%;
    border: none;
    background-color: #047d40;
    color: white;
    padding: 10px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;

    &:disabled {
        background-color: gray;
        cursor: not-allowed;
    }
`;

interface ProductCardProps {
    product: Product;
}

const ProductCard: FC<ProductCardProps> = ({ product }) => {
    const { addProductToCart } = useContext(Context) as ProductContextState;

    return (
        <Container>
            <ImageContainer>
                <Image src={product.imageUrl} alt={product.name} />
            </ImageContainer>
            <InfoContainer>
                <div>
                    <Name>{product.name}</Name>
                    <Description>{product.description}</Description>
                    <Price>${product.price.toFixed(2)}</Price>
                </div>
                <AddButton disabled={product.amount <= 0} onClick={() => addProductToCart(product)}>
                    <ShoppingCartOutlined style={{ fontSize: 18 }} />
                    {product.amount <= 0 ? "Sin stock" : "Agregar al carrito"}
                </AddButton>
            </InfoContainer>
        </Container>
    );
};

export default ProductCard;
