import { createSlice } from "@reduxjs/toolkit";
import { Bounce, toast, Zoom } from "react-toastify";


const initialstate = {
    items:JSON.parse(localStorage.getItem('collection')) || []
}


const collectionSlice = createSlice({
    name:'collection',
    initialState:initialstate,
    reducers:{
        addcollection : (state , action)=>{
            const alreadyexists = state.items.find(
                item => item.id === action.payload.id
            )
            if(!alreadyexists){
                state.items.push(action.payload)
                localStorage.setItem('collection',JSON.stringify(state.items))
            }

        },
        removecollection : (state , action)=>{
            state.items = state.items.filter(
                item=> item.id !== action.payload.id
            )
            localStorage.setItem('collection',JSON.stringify(state.items))
            



        },
        clearcollection :(state)=>{
            state.items = []
            localStorage.removecollection('collection')

        },
        addedToast :()=>{
                toast.success('Added to Collection', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Zoom,
                });

        },
        removeToast: ()=>{
            toast.info('Removed from collection', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
            });
        }

} 
})

export const {addcollection , removecollection , clearcollection , addedToast , removeToast} = collectionSlice.actions
export default collectionSlice.reducer