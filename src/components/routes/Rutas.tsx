import {Routes, Route, BrowserRouter} from 'react-router-dom';
import Home from '../pages/index';
import Consumir from '../pages/consumir';
import Header from '../layout/Header';

const Rutas = () => {
    return (
        <>
            <BrowserRouter>
                <Header />

                <section >
                    <article>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/Home" element={<Home />} />
                            <Route path="/Consumir" element={<Consumir />} />
                        </Routes>
                    </article>
                </section>
            </BrowserRouter>
        </>
    );
};

export default Rutas;