import {configureStore} from "@reduxjs/toolkit";
import quote from "../features/quote/quoteSlice.ts";
import balance from "../features/account/balanceSlice.ts";


export const store = configureStore({
    reducer:{
        quote, balance
}
})