import React from 'react'
import Header from './components/header'
import Carrousel from './components/Carrousel'
import PageInicio from './components/PageInicio'
import PageProdutos from './components/PageProdutos'
import PageSobre from './components/PageSobre'

function App() {
  return (
    <div>

      <header>
        <Header />
      </header>

      <main>
        <PageInicio />
        <PageProdutos />
        <PageSobre />
      </main>

    </div>
  )
}

export default App