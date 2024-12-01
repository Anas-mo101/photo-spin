import { BrowserRouter, Switch } from "react-router-dom";

import LoggedInLayout from "../components/LoggedInLayout";
import { AuthProvider } from "../context/AuthContext";
import Home from "../pages/Home";
import Login from "../pages/Login";

import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

import Route from "./Route";
import Admin from "../pages/Admin";
import Profile from "../pages/Profile";
import Footer from "../components/Footer";
import Category from "../pages/Category";
import Product from "../pages/Product";

function Routes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Switch>
          <Route exact path="/login" component={Login} />
          <LoggedInLayout>
            <Route exact path="/" component={Home} isPrivate={true} />
            <Route exact path="/admin" component={Admin} isPrivate={true} />
            <Route exact path="/category" component={Category} isPrivate={true} />
            <Route exact path="/product" component={Product} isPrivate={true} />
            <Route exact path="/profile" component={Profile} isPrivate={true} />
          </LoggedInLayout>
        </Switch>
        <Footer/>
        <ToastContainer autoClose={3000} />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default Routes;
