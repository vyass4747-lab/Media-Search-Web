import {createSlice} from '@reduxjs/toolkit'

const searchslice = createSlice({
    name:"search",
    initialState:{
        query:"",
        activetabs:'photos',
        loading : false,
        results :[],
        error:null,
    },
    reducers:{
        setQuery(state,action){
            state.query = action.payload
        },
        setActiveTabs(state,action){
            state.activetabs = action.payload
        },
        setLoading(state){
            state.loading=true
            state.error= null
        },
        setResult(state,action){
            state.results = action.payload
            state.loading = false
        },
        setError(state,action){
            state.error = action.payload
            state.loading = false
        },
        clearResults(state){
            state.results = []
        }

    }
})

export const  {setQuery,setError, setActiveTabs,setLoading,setResult,clearResults} = searchslice.actions
export default searchslice.reducer