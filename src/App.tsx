import { Navigate, Route, Routes } from 'react-router-dom'
import Header from './components/Header/Header'
import ListsNavigation from './components/ListsNavigation/ListsNavigation'
import Layout from './shared/Layout/Layout'
import FirstListPage from './pages/FirstListPage/FirstListPage'
import SecondListPage from './pages/SecondListPage/SecondListPage'

import './App.scss'

function App() {
    return (
        <>
            <Header />
            <Layout>
                <ListsNavigation />
                <Routes>
                    <Route path='/' element={<Navigate to='/first' replace />}></Route>
                    <Route path='/first' element={<FirstListPage />}></Route>
                    <Route path='/second' element={<SecondListPage />}></Route>
                    {/* <Route path='/third' element={}></Route>
                    <Route path='/fourth' element={}></Route> */}
                </Routes>
            </Layout>
        </>
    )
}

export default App

