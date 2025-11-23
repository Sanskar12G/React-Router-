import React from "react";
import Header from './components/Header/HeaderPage'
import Footer from './components/Footer/Footer'
import { Outlet } from "react-router-dom";

function Layout() {
    return (
        <>
            <Header />
            {/* outlet add karne ke baad upar aur neeche ka sab same rahega 
    bus jo bhi oulet mein paas karenge wahan pe aap cheezon ko change kar sakte hain */}
            <Outlet />
            <Footer />

        </>
    )
}

export default Layout;