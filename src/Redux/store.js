import {configureStore} from '@reduxjs/toolkit'
import searchReducer from './features/searchslice'
import collectionReducer from './features/collectionslice'

export const store = configureStore({
    reducer:{
       search : searchReducer,
       collection:collectionReducer
    }
})
