import { useState, type FC } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { sliderItems } from "./sliderData";

const Container = styled.div`
    width: 100%;
    height: 70vh;
    display: flex;
    position: relative;
    overflow: hidden;
`;

const Arrow = styled.div<{ direction: string }>`
    width: 40px;
    height: 40px;
    background-color: rgba(255, 255, 255, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    bottom: 0;
    margin: auto;
    ${(props) => (props.direction === "left" ? "left: 10px;" : "right: 10px;")}
    cursor: pointer;
    opacity: 0.5;
    z-index: 2;
    border-radius: 50%;
`;

const Wrapper = styled.div<{ index: number }>`
    height: 100%;
    display: flex;
    transform: translateX(${(props) => props.index * -100}vw);
    transition: all 1s ease;
`;

const Slide = styled.div<{ bg: string }>`
    width: 100vw;
    height: 70vh;
    display: flex;
    align-items: center;
    background-color: ${(props) => props.bg};
`;

const InfoContainer = styled.div`
    flex: 1;
    padding: 50px;
`;

const Title = styled.h1`
    font-size: 70px;
`;

const Desc = styled.p`
    margin: 30px 0;
    font-size: 20px;
    font-weight: 500;
    letter-spacing: 3px;
`;

const ShopButton = styled.button`
    padding: 10px;
    font-size: 20px;
    background-color: transparent;
    cursor: pointer;
`;

const Slider: FC = () => {
    const [slideIndex, setSlideIndex] = useState<number>(0);
    const navigate = useNavigate();

    const handleClick = (direction: string) => {
        if (direction === "left") {
            setSlideIndex(slideIndex > 0 ? slideIndex - 1 : sliderItems.length - 1);
        } else {
            setSlideIndex(slideIndex < sliderItems.length - 1 ? slideIndex + 1 : 0);
        }
    };

    const navigateToShop = () => {
        navigate("/shop");
        window.scrollTo(0, 0);
    };

    return (
        <Container>
            <Arrow direction="left" onClick={() => handleClick("left")}>
                <ArrowBackIosIcon />
            </Arrow>
            <Wrapper index={slideIndex}>
                {sliderItems.map((item) => (
                    <Slide bg={item.bg} key={item.id}>
                        <InfoContainer>
                            <Title>{item.title}</Title>
                            <Desc>{item.description}</Desc>
                            <ShopButton onClick={navigateToShop}>Compra Ahora</ShopButton>
                        </InfoContainer>
                    </Slide>
                ))}
            </Wrapper>
            <Arrow direction="right" onClick={() => handleClick("right")}>
                <ArrowForwardIosIcon />
            </Arrow>
        </Container>
    );
};

export default Slider;
