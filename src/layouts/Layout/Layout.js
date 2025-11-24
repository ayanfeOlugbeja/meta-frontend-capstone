import './Layout.css'
import Topbar from '../Topbar/Topbar'
import Footer from '../Footer/Footer'

const Layout = ({ children }) => {
  return (
    <>
      <Topbar />
      <main className='main-content' data-testid='main-content'>
        {children}
      </main>
      <Footer />
    </>
  )
}

export default Layout
