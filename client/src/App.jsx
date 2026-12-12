// Generic Fantasy MMO | Group 3 | App | Student IDs pending confirmation
import { useState } from "react";
import { BrowserRouter, NavLink, Navigate, Outlet, Route, Routes, useParams } from "react-router-dom";
import { useSession } from "./auth.js";
import { logout } from "./api.js";
import Signin from "./pages/Signin.jsx";
import Signup from "./pages/Signup.jsx";
import Profile from "./pages/Profile.jsx";
import CreateCharacter from "./pages/CreateCharacter.jsx";
import "./styles/App.css";

// Discover the other teams' pages as their commits arrive.
const pages = import.meta.glob("./pages/*.jsx", { eager: true });

function CharacterPage({ name }) {
  const { id } = useParams();
  const Page = pages["./pages/" + name + ".jsx"]?.default;
  if (!Page) return <p role="status">This page is awaiting integration.</p>;
  return <Page key={id} />;
}

function Navigation() {
  const session = useSession();
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar navbar-expand-lg" data-bs-theme="dark" aria-label="Main">
      <div className="container">
        <NavLink className="navbar-brand" to="/characters" onClick={() => setOpen(false)}>Generic Fantasy MMO</NavLink>
        <button className="navbar-toggler" aria-label="Toggle menu" aria-expanded={open}
          aria-controls="menu" onClick={() => setOpen(!open)}>
          <span className="navbar-toggler-icon" />
        </button>
        <div id="menu" className={"collapse navbar-collapse" + (open ? " show" : "")}>
          <div className="navbar-nav ms-auto" onClick={() => setOpen(false)}>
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
      <div className="container py-5">
        <Routes>
          <Route path="/" element={<Navigate to="/characters" replace />} />
          <Route path="/characters" element={<CharacterPage name="Directory" />} />
          <Route path="/characters/:id" element={<CharacterPage name="CharacterDetail" />} />
          <Route path="/signin" element={<main className="panel narrow"><Signin /></main>} />
          <Route path="/signup" element={<Signup />} />
          <Route element={<Protected />}>
            <Route path="/profile" element={<Profile />} />
            <Route path="/my-characters" element={<CharacterPage name="MyCharacters" />} />
            <Route path="/characters/new" element={<CreateCharacter />} />
            <Route path="/characters/:id/edit" element={<CharacterPage name="EditCharacter" />} />
            <Route path="/characters/:id/history" element={<CharacterPage name="CharacterHistory" />} />
          </Route>
          <Route path="*" element={<main><h1>Page not found</h1><NavLink to="/characters">Return to directory</NavLink></main>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
