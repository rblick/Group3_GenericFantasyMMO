/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Map public and protected pages and display navigation.
*/
import { useState } from "react";
import { BrowserRouter, NavLink, Navigate, Outlet, Route, Routes } from "react-router-dom";
import { useSession } from "./auth.js";
import { logout } from "./api.js";
import Signin from "./pages/Signin.jsx";
import Signup from "./pages/Signup.jsx";
import Profile from "./pages/Profile.jsx";
import CreateCharacter from "./pages/CreateCharacter.jsx";
import Directory from "./pages/Directory.jsx";
import CharacterDetail from "./pages/CharacterDetail.jsx";
import MyCharacters from "./pages/MyCharacters.jsx";
import EditCharacter from "./pages/EditCharacter.jsx";
import CharacterHistory from "./pages/CharacterHistory.jsx";
import "./styles/App.css";

// Collapse the mobile menu after a selection.
function Navigation() {
  const session = useSession();
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar navbar-expand-lg" aria-label="Main">
      <div className="container">
        <NavLink className="navbar-brand" to="/characters" onClick={() => setOpen(false)}>
          <img src="/images/generic-fantasy.png" alt="Generic Fantasy MMO" />
        </NavLink>
        <button className="navbar-toggler" aria-label="Toggle menu" aria-expanded={open}
          aria-controls="menu" onClick={() => setOpen(!open)}>
          <span className="navbar-toggler-icon" />
        </button>
        <div id="menu" className={"collapse navbar-collapse" + (open ? " show" : "")}>
          <div className="navbar-nav" onClick={() => setOpen(false)}>
            <NavLink className="nav-link" to="/characters" end>Directory</NavLink>
            {session ? <>
              <NavLink className="nav-link" to="/my-characters">My Characters</NavLink>
              <NavLink className="nav-link" to="/characters/new">Create Character</NavLink>
              <NavLink className="nav-link" to="/profile">Profile</NavLink>
              <button className="nav-link" onClick={logout}>Logout</button>
            </> : <>
              <NavLink className="nav-link" to="/signin">Sign in</NavLink>
              <NavLink className="nav-link" to="/signup">Register</NavLink>
            </>}
          </div>
        </div>
      </div>
    </nav>
  );
}

// Server middleware still checks tokens and ownership.
function Protected() {
  return useSession() ? <Outlet /> : <Navigate to="/signin" replace />;
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Navigation />
      <div className="container content">
        <Routes>
          <Route path="/" element={<Navigate to="/characters" replace />} />
          <Route path="/characters" element={<Directory />} />
          <Route path="/characters/:id" element={<CharacterDetail />} />
          <Route path="/signin" element={<main className="panel narrow"><Signin /></main>} />
          <Route path="/signup" element={<Signup />} />
          <Route element={<Protected />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/my-characters" element={<MyCharacters />} />
            <Route path="/characters/new" element={<CreateCharacter />} />
            <Route path="/characters/:id/edit" element={<EditCharacter />} />
            <Route path="/characters/:id/history" element={<CharacterHistory />} />
          </Route>
          <Route path="*" element={<main><h1>Page not found</h1><NavLink to="/characters">Return to directory</NavLink></main>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
