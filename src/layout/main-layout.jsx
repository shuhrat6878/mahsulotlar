import { Link, Outlet } from 'react-router-dom'
import { Header } from './header'
import { Footer } from './footer'

export const MainLayout = () => {
    return (
        <>
            <div className=' h-screen flex flex-col justify-between'>

                <Header/>
                <main>
                    <Outlet />
                </main>
                <Footer/>
                
            </div>
        </>
    )
}