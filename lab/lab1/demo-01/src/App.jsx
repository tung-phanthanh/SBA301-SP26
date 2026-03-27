import NavigationBar from "./components/Navbar"
import OrchidList from "./components/OrchidList"

function App() {
  return (
    <>
      <NavigationBar />
      <div className="container mt-4">
        <h2 className="text-center mb-4">List of Orchids</h2>
        <OrchidList />
      </div>
    </>
  )
}

export default App
