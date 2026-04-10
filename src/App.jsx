import './App.css'
import Card from './components/Card'
import tunnels from './assets/tunnels.jpg'
import syndicate from './assets/Syndicate.jpg'
import timereal from './assets/timereal.jpg'

function App() {

  return (
    <>
      <Card title='Tunnels' autor='The peoples thieves' description='teste' texto='Ouvir' capa={tunnels} tracks='12' release='19/08/2021'/>
      <Card title='Syndicate' autor='The Midnight' description='teste' texto='Ouvir' capa={syndicate} tracks='17' release='01/11/2024'/>
      <Card title="Time Isn't Real (Deluxe Edition)" autor='Grabbitz' description='teste' texto='Ouvir' capa={timereal} tracks='17' release='09/02/2023'/>

    </>
  )
}

export default App
