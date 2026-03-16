import { StrictMode } from 'react'
import { Provider } from 'react-redux'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { store } from './store/store.ts'
import App from './App.tsx'
import CustomDragLayer from './components/CustomDragLayer/CustomDragLayer.tsx'

import './index.scss'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <DndProvider backend={HTML5Backend}>
                <Provider store={store}>
                    <App />
                    <CustomDragLayer />
                </Provider>
            </DndProvider>
        </BrowserRouter>
    </StrictMode>
)

