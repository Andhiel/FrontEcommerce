import { useContext, useEffect, useRef, useState, type FC } from "react";
import styled from "styled-components";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { api } from "../../Services/api";
import { Context } from "../../Context/ProductContext";
import type { Product, ProductContextState } from "../../Types/Product";
import ProductCard from "../ProductCard/ProductCard";

const Container = styled.div`
    background-color: ${(props) => props.theme.background};
    color: ${(props) => props.theme.text};
    min-height: calc(100vh - 100px);
    padding: 20px;
    position: relative;
`;

const Grid = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
`;

const EmptyMessage = styled.p`
    text-align: center;
    font-size: 18px;
    margin-top: 50px;
`;

const UpArrowWrapper = styled.div`
    position: fixed;
    bottom: 10%;
    left: 5%;
    cursor: pointer;
    background-color: ${(props) => props.theme.body};
    border-radius: 50%;
    box-shadow: 0 0 10px 3px rgba(0, 0, 0, 0.2);
    padding: 8px;
    display: flex;
`;

const ProductLayout: FC = () => {
    const { search } = useContext(Context) as ProductContextState;
    const [products, setProducts] = useState<Product[]>([]);
    const [visible, setVisible] = useState<boolean>(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        async function getProducts() {
            try {
                const { data } = await api.get<Product[]>("/products");
                setProducts(data);
            } catch (error) {
                console.error("No se pudieron cargar los productos", error);
            }
        }
        getProducts();
    }, []);

    const toggleVisible = () => {
        if (ref.current !== null) {
            const scrolled = ref.current.scrollTop;
            if (scrolled > 300) {
                setVisible(true);
            } else if (scrolled <= 300) {
                setVisible(false);
            }
        }
    };

    const handleScrollToTop = () => {
        if (ref.current !== null) {
            ref.current.scrollTo({ top: 0, left: 0, behavior: "smooth" });
        }
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    };

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <Container ref={ref} onScroll={toggleVisible}>
            {filteredProducts.length === 0 ? (
                <EmptyMessage>No se encontraron productos</EmptyMessage>
            ) : (
                <Grid>
                    {filteredProducts.map((product) => (
                        <ProductCard product={product} key={product.productId} />
                    ))}
                </Grid>
            )}
            {visible && (
                <UpArrowWrapper onClick={handleScrollToTop}>
                    <KeyboardArrowUpIcon />
                </UpArrowWrapper>
            )}
        </Container>
    );
};

export default ProductLayout;
