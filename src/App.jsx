import './App.css'
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import Home from "./pages/Home.jsx";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import {ROUTES} from "./routes/routes.js";
import Show from "./pages/product/Show.jsx";
import WishList from "./pages/user/WishList.jsx";

function App() {
    return (
        <>
            <Router>
                <Header className='mb-8'/>
                <main>
                    <Routes>
                        <Route path={ROUTES.HOME} element={<Home/>}/>
                        <Route path={ROUTES.PRODUCT_SHOW} element={<Show/>}/>
                        <Route path={ROUTES.USER_WISHLIST} element={<WishList/>}/>
                    </Routes>
                </main>
                <Footer/>
            </Router>
        </>
    )
}

export default App
