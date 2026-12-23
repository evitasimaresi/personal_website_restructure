import { useRoutes } from 'react-router'
import FullLayout from '@core/layouts/FullLayout'
import { appRoutes } from './router'

function App() {
  const routes = useRoutes(appRoutes)

  return <FullLayout>{routes}</FullLayout>
}

export default App
