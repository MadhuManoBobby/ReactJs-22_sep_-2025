import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const CustomerSlice = createSlice({
    name:"Customer",
    initialState,
    reducers:{
        addCustomer(state,action){
            state.push(action.payload)
        },
        deleteCustomer(state,action){
           const filteredIndex = action.payload;
            return state.filter((val,index) => index!==filteredIndex)
        }
    }
})

export const {addCustomer,deleteCustomer} = CustomerSlice.actions;
export default CustomerSlice.reducer