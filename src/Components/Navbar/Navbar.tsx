import { useContext, useRef, type FC } from "react";
import styled from "styled-components";
import Search from "@mui/icons-material/Search";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";
import StorefrontIcon from "@mui/icons-material/Storefront";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import Badge from "@mui/material/Badge";
import { useNavigate } from "react-router-dom";
import { Context } from "../../Context/ProductContext";
import type { ProductContextState } from "../../Types/Product";

const Container = styled.div`
    height: 100px;
    background-color: ${(props) => props.theme.body};
    color: ${(props) => props.theme.text};
    position: sticky;
    z-index: 2;
    width: 100vw;
    top: 0;
    border-bottom: 2px solid ${(props) => props.theme.border};
`;

const Wrapper = styled.div`
    height: 100%;
    padding: 10px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const Left = styled.div`
    flex: 1;
    display: flex;
    align-items: center;
`;

const SearchContainer = styled.form`
    border: 1px solid ${(props) => props.theme.border};
    display: flex;
    align-items: center;
    margin-left: 25px;
    padding: 5px;
    border-radius: 5px;
`;

const Input = styled.input`
    border: none;
    background: transparent;
    color: ${(props) => props.theme.text};
    &:focus {
        outline: none;
        background: transparent;
    }
`;

const Button = styled.button`
    border: none;
    background: transparent;
`;

const Center = styled.div`
    flex: 1;
    display: flex;
    justify-content: center;
    height: 100%;
    cursor: pointer;
`;

const Logo = styled.p`
    align-self: space-between;
    cursor: pointer;
    letter-spacing: 6px;
    font-size: 2.2em;
    color: ${(props) => props.theme.text};
`;

const LogoMirror = styled.p`
    position: absolute;
    cursor: pointer;
    letter-spacing: 6px;
    font-size: 2.2em;
    transform: scale(1, -1) translateY(-67%);
    ${(props) => props.theme.gradient};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
`;

const Right = styled.div`
    flex: 1;
    display: flex;
    justify-content: flex-end;
    align-items: center;
`;

const MenuItem = styled.div`
    font-size: 14px;
    cursor: pointer;
    margin-left: 24px;
`;

const Navbar: FC = () => {
    const { products, itemSearch } = useContext(Context) as ProductContextState;

    const navigate = useNavigate();

    const navigateToHome = () => {
        navigate("/");
        window.scrollTo(0, 0);
    };

    const navigateToLogin = () => {
        if (localStorage.getItem("curUserL") === "true") {
            navigate("/profile");
        } else {
            navigate("/login");
        }
        window.scrollTo(0, 0);
    };

    const navigateToCart = () => {
        navigate("/cart");
        window.scrollTo(0, 0);
    };

    const navigateToShop = () => {
        navigate("/shop");
        window.scrollTo(0, 0);
    };

    const updateCartAmount = (): number => {
        let itemsInCart = 0;
        for (const product of products) {
            itemsInCart += product.amount;
        }
        return itemsInCart;
    };

    let searchedProduct: string;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        searchedProduct = e.target.value;
    };

    const ref = useRef<HTMLInputElement>(null);

    const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>): void => {
        e.preventDefault();
        itemSearch(searchedProduct);
        if (ref.current !== null) {
            ref.current.value = "";
        }
        navigateToShop();
    };

    return (
        <Container>
            <Wrapper>
                <Left>
                    <SearchContainer>
                        <Input ref={ref} placeholder="Search" name="searchbar" onChange={handleChange} />
                        <Button onClick={handleSubmit}>
                            <Search style={{ color: "gray", fontSize: 16, cursor: "pointer" }} />
                        </Button>
                    </SearchContainer>
                </Left>
                <Center onClick={navigateToHome}>
                    <Logo>Compucoltis</Logo>
                    <LogoMirror>Compucoltis</LogoMirror>
                </Center>
                <Right>
                    <MenuItem onClick={navigateToShop}>
                        <StorefrontIcon style={{ opacity: 0.6, fontSize: "2em" }} />
                    </MenuItem>
                    <MenuItem onClick={navigateToLogin}>
                        <AccountCircleIcon style={{ opacity: 0.6, fontSize: "2em" }} />
                    </MenuItem>
                    <MenuItem>
                        <Badge badgeContent={updateCartAmount()} color="primary" onClick={navigateToCart}>
                            <ShoppingCartOutlined style={{ opacity: 0.6, fontSize: "2em" }} />
                        </Badge>
                    </MenuItem>
                </Right>
            </Wrapper>
        </Container>
    );
};

export default Navbar;
