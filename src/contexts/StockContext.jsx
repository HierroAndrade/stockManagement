import { createContext, useContext } from "react";
import useStockData from "../hooks/useStockData";

export const StockContext = createContext();


export function StockContextProvider({ children }) {
    const stockData = useStockData();

    return (
        <StockContext.Provider value={stockData}>
            {children}
        </StockContext.Provider>
    )

}

export function useStock() {
    return useContext(StockContext);
}
