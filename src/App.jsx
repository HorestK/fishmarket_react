import './App.css'
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import Home from "./pages/Home.jsx";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import {ROUTES} from "./routes/routes.js";
import Show from "./pages/product/Show.jsx";

function App() {
    return (
        <>
            <Header className='mb-8'/>
            <main>
                <Router>
                    <Routes>
                        <Route path={ROUTES.HOME} element={<Home/>}/>
                        <Route path={ROUTES.PRODUCT_SHOW} element={<Show/>}/>
                    </Routes>
                </Router>
            </main>
            <Footer/>
        </>
    )
}

export default App
