import React, { useEffect, useRef, useState } from 'react'
import { ViewCustomer } from './ViewCustomer'
import { addCustomer as addCustomerAction} from './Slice/CustomerSlice'
import { useDispatch } from 'react-redux'

export const AddCustomer = () => {
    const [customer,setCustomer] = useState([])
    const[input,setInput] = useState("")
    const inputFocus = useRef(null)
    const dispatch = useDispatch()

   useEffect(() => {
    inputFocus.current.focus()
   })

    const addCustomer = () => {
        if(input){
            // setCustomer(preState => [...preState,input])
            dispatch(addCustomerAction(input))
            setInput("")
            console.log(customer);
        }
    }
  return (
    <div>
        <input type="text" ref={inputFocus} value={input} onChange={e=> setInput(e.target.value)}/>
        <button onClick={addCustomer}>Add Customer</button>
        {/* <ViewCustomer customer={customer}/> */}
    </div>
  )
}
