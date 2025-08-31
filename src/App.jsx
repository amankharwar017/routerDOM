import React from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import { About, Home, Contact, Posts, Error, PostDetail, Login } from "./pages";
import RootLayout from "./layout/RootLayout";
import RequiredAuth from "./components/RequiredAuth";
import AuthProvider from "./context/AuthProvider";
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route
        path="posts"
        element={
          <RequiredAuth>
            <Posts />
          </RequiredAuth>
        }
      />
      <Route path="posts/:id" element={<PostDetail />} />
      <Route path="*" element={<Error />} />
      <Route path="login" element={<Login />} />
    </Route>
  )
);
function App() {
  return (
    <div>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </div>
  );
}

export default App;
