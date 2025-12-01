
import { createRoot } from 'react-dom/client'
import {App} from './App'
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'
import {ToastContainer}from "react-toastify"
import { Fragment } from 'react';
const root= createRoot(document.getElementById("root"))
// root.render(<App/>)
root.render(<Fragment>
    <App/>
    <ToastContainer/>
</Fragment>)
