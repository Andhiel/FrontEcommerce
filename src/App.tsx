import type { FC } from "react";
import { BrowserRouter } from "react-router-dom";
import { UserProvider } from "./Context/UserContext";
import { ProductProvider } from "./Context/ProductContext";
import Home from "./Components/Home";

const App: FC = () => {
    return (
        <BrowserRouter>
            <UserProvider>
                <ProductProvider>
                    <Home />
                </ProductProvider>
            </UserProvider>
        </BrowserRouter>
    );
};

export default App;
