
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { NavBar } from './Component/NavBar'
import { Footer } from './Component/Footer'
import { AuthForm } from './Component/Auth/RegisterForm'

import { TransactionForm } from './Component/TransactionForm'
import { BudgetsForm } from './Component/BudgetsForm'
import { Calculator } from './Component/Calculator'
import { Analytics } from './Component/Analytics'
import { Profile } from './Component/Profile'
import { HomeSection } from './Component/HomeSection'
import { AddTransaction } from './Component/Add-Transaction'
import { ScrollToTop } from './Component/ScrollToTop'
import { AddBudgets } from './Component/Add-Budgets'


function App() {


  return (
    <>
      <BrowserRouter>
        <NavBar />
        <ScrollToTop />
        <Routes>
          <Route path='/' element={<HomeSection />}></Route>
          <Route path='/register' element={<AuthForm />}></Route>
          <Route path='/transaction' element={<TransactionForm />}></Route>
          <Route path='/budgets' element={<BudgetsForm />}></Route>
          <Route path='/calculator' element={<Calculator />}></Route>
          <Route path='/analytics' element={<Analytics />}></Route>
          <Route path='/profile' element={<Profile />}></Route>
          <Route path='/add-transaction' element={
            <AddTransaction />
          }></Route>
          <Route path='/add-budget' element={
            <AddBudgets />
          }></Route>

        </Routes>
      </BrowserRouter>
      <Footer />
    </>
  )
}

export default App
