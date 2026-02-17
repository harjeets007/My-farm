import React from 'react'
import Navbar from '../Navbar'
import Footer from '../Footer'

export default function PublicLayout({ children }) {
    return (
        <>
            <div className='w-full'>
                <Navbar />
                <main>{children}</main>
                <Footer />
            </div>
        </>
    )
}