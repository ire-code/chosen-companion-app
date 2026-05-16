// import { Routes, Route } from 'react-router-dom'

// import Home from './pages/Home'
// import Login from './pages/Login'
// import Characters from './pages/Characters'
// import Collections from './pages/Collections'
// import Timeline from './pages/Timeline'
// import Reflections from './pages/Reflections'
// import Profile from './pages/Profile'

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/characters" element={<Characters />} />
//       <Route path="/collections" element={<Collections />} />
//       <Route path="/timeline" element={<Timeline />} />
//       <Route path="/reflections" element={<Reflections />} />
//       <Route path="/profile" element={<Profile />} />
//     </Routes>
//   )
// }

// export default App

import { Routes, Route } from 'react-router-dom'

import Layout from './layout/Layout'

import Home from './pages/Home'
import Login from './pages/Login'
import Characters from './pages/Characters'
import Collections from './pages/Collections'
import Timeline from './pages/Timeline'
import Reflections from './pages/Reflections'
import Profile from './pages/Profile'
import CharacterDetail from './pages/CharacterDetail'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/reflections" element={<Reflections />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/characters/:id" element={<CharacterDetail />} />
      </Routes>
    </Layout>
  )
}

export default App