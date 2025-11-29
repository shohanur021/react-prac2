import { Outlet } from "react-router";
import Header from "../homePage/Header";
import Footer from "../homePage/Footer";

function MainLayout() {
  return (
    <>
      <Header></Header>
      <Outlet></Outlet>
      <Footer></Footer>
    </>
  );
}

export default MainLayout;