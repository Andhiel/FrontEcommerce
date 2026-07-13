import { useState, type FC } from "react";
import { Routes, Route } from "react-router-dom";
import styled, { ThemeProvider } from "styled-components";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";

import { lightTheme, darkTheme } from "./Theme";
import { GlobalStyles } from "./globalStyles";

import Announcement from "./Announcement/Announcement";
import Navbar from "./Navbar/Navbar";
import Footer from "./Footer/Footer";
import Slider from "./Slider/Slider";
import ProductLayout from "./ProductLayout/ProductLayout";
import Cart from "./Cart/Cart";
import Login from "./LoginRegister/Login";
import UserProfile from "./UserProfile/UserProfile";
import CheckoutCompleted from "./CheckoutCompleted/CheckoutCompleted";

const Container = styled.div`
    background-color: ${(props) => props.theme.background};
`;

const ThemeButton = styled.button`
    position: fixed;
    z-index: 3;
    bottom: 60px;
    right: 20px;
    background: transparent;
    cursor: pointer;
    border: none;
`;

const Home: FC = () => {
    const [theme, setTheme] = useState<"light" | "dark">("light");

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    const logged = localStorage.getItem("curUserL") === "true";

    return (
        <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
            <GlobalStyles />
            <ThemeButton onClick={toggleTheme}>
                {theme === "light" ? (
                    <DarkModeOutlinedIcon style={{ fontSize: "2em" }} />
                ) : (
                    <LightModeOutlinedIcon style={{ fontSize: "2em", borderRadius: "50%" }} />
                )}
            </ThemeButton>
            <Container>
                <Announcement />
                <Navbar />
                <Routes>
                    <Route path="/" element={<Slider />} />
                    <Route path="/shop" element={<ProductLayout />} />
                    {logged ? <Route path="/profile" element={<UserProfile />} /> : null}
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/success" element={<CheckoutCompleted />} />
                </Routes>
                <Footer />
            </Container>
        </ThemeProvider>
    );
};

export default Home;
