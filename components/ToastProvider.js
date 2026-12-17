"use client"
import { ToastContainer,Bounce } from "react-toastify";


export default function ToastProvider() {
    return (
        <ToastContainer
position="bottom-left"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="dark"
transition={Bounce}
/>
    )
}
