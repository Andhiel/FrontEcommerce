import { useState, type ReactNode } from "react";
import styled from "styled-components";
import NewTabs from "../Tabs/NewTabs";

const Overlay = styled.div`
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
`;

const Box = styled.div`
    background-color: ${(props) => props.theme.body};
    border-radius: 5px;
    box-shadow: 0 0 20px 5px rgba(0, 0, 0, 0.3);
`;

interface ModalType {
    children?: ReactNode;
    isOpen: boolean;
    toggle: () => void;
}

export default function Modal(props: ModalType) {
    return (
        <>
            {props.isOpen && (
                <Overlay className="modal-over" onClick={props.toggle}>
                    <Box className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <NewTabs />
                        {props.children}
                    </Box>
                </Overlay>
            )}
        </>
    );
}

export function useModal() {
    const [isOpen, setIsOpen] = useState(false);
    const toggle = () => {
        setIsOpen(!isOpen);
    };
    return { isOpen, toggle };
}
