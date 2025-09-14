import { BrowserRouter, Route, Routes, Link, HashRouter, MemoryRouter, NavLink } from 'react-router';

import Home from './components/home';
import Posts from './components/posts';
import Profile from './components/profile';
import PostItem from './components/postitem';
import NotFound from './components/404';

// Nested Routes Example
import Guests from './components/guests';
import Users from './components/users';
import Admins from './components/admins';


function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <header className="d-flex flex-wrap justify-content-center py-3 mb-4 border-bottom">
          <Link to="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-dark text-decoration-none">
            <span className="fs-4">My App</span>
          </Link>
          <ul className='nav nav-pills'>
            <li className="nav-item">
              <NavLink to="/"
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="posts"
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                Posts
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="profile"
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                Profile
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="users"
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                Users
              </NavLink>
            </li>
          </ul>
        </header>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="posts" element={<Posts />} />
          <Route path="posts/:id" element={<PostItem />} />
          <Route path="profile" element={<Profile />} />
          <Route path="users" element={<Users />}>
            <Route path="guests" element={<Guests />} />
            <Route path="admins" element={<Admins />} />
          </Route>
          {/* <Route path="users/admins" element={<Admins />} />
          <Route path="users/guests" element={<Guests />} /> */}
          {/* <Route path="*" element={<NotFound />} /> */}

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
