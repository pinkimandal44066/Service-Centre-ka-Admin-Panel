// import { Suspense, lazy } from 'react';
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import LayOut from './layout/LayOut';
// import Loading from './componants/pages/Loading';
// import { Toaster } from "react-hot-toast";


// // Lazy loading the components
// const Home = lazy(() => import('./componants/Home/Home'));
// // const Aboutus = lazy(() => import('./componants/pages/Aboutus'));

// function App() {
//     return (
//         <div style={{ fontFamily: 'Inter, sans-serif' }} className="">
//             <Router>
//                 <Suspense fallback={<div><Loading /></div>}>
//                     <Routes>
//                         {/* <Route path='/' element={<LayOut />}> */}
//                             <Route path="/" element={<Home />} />
//                             {/* <Route path="/aboutus" element={<Aboutus />} /> */}
//                         {/* </Route> */}
//                     </Routes>
//                 </Suspense>
//                 <Toaster />
//             </Router>
//         </div>
//     );
// }

// export default App;
import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Loading from './componants/pages/Loading';
import { Toaster } from "react-hot-toast";
import AdminDashboard from './componants/pages/AdminDashboard';
import ServiceCenter from './componants/pages/Servicecenter';
import ServiceAddProduct from './componants/pages/ServiceAddProduct';
import Invoices from './componants/pages/ Invoices';
import PartyStock from './componants/pages/  PartyStock'
import Reports from './componants/pages/  Reports'
import Settings from './componants/pages/Settings'

// Lazy loading pages
// const AdminDashboard = lazy(() => import('./componants/pages/AdminDashboard'));
// const ServiceCenter = lazy(() => import('./componants/pages/ServiceCenter'));
// const ServiceAddProduct = lazy(() => import('./componants/pages/ServiceAddProduct'));
// const Invoices = lazy(() => import('./componants/pages/Invoices'));
// const PartyStock = lazy(() => import('./componants/pages/PartyStock'));
// const Reports = lazy(() => import('./componants/pages/Reports'));
// const Settings = lazy(() => import('./componants/pages/Settings'));

function App() {
    return (
        <div style={{ fontFamily: 'Inter, sans-serif' }}>
            <Router>
                <Suspense fallback={<div><Loading /></div>}>
                    <Routes>
                        {/* MAIN ADMIN PAGES */}
                        <Route path="/" element={<AdminDashboard />} />
                        <Route path="/service-center" element={<ServiceCenter />} />
                        <Route path="/service-center/add-product" element={<ServiceAddProduct />} />
                        <Route path="/invoices" element={<Invoices/>} />
                        <Route path="/party-stock" element={<PartyStock />} />
                        <Route path="/reports" element={<Reports />} />
                        <Route path="/settings" element={<Settings />} />
                    </Routes>
                </Suspense>
                <Toaster />
            </Router>
        </div>
    );
}

export default App;
