import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import GenericPage from './pages/GenericPage'
import Research from './pages/Research'
function NotFound(){return <div className="inner-page"><h1>Page not found</h1><p>The requested BEDIA documentation page does not exist.</p></div>}
export default function App(){
 return <Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="research" element={<Research/>}/><Route path=":section" element={<GenericPage/>}/><Route path="*" element={<NotFound/>}/></Route></Routes>
}
