import { Link, Outlet } from "react-router-dom"
import { adminRoutes } from '@packages/shared/src/routes/admin'
import { shopRoutes } from '@packages/shared/src/routes/shop'

function App() {
    return (
        <div data-testid="App.DataTestId">
            <h1>Page</h1>

            <Link to={adminRoutes.about}>About</Link>
            <br />
            <Link to={shopRoutes.main}>Shop</Link>

            <Outlet />
        </div>
    )
}

export default App