import React, { lazy, Suspense } from "react";
import { Link, NavLink, useRoutes } from "react-router-dom";
const Uquvmarkaz = lazy(() => import("./uquvmarkaz/Uquvmarkaz"));
const UquvBulimi = lazy(() => import("./uquvBulimi/UquvBulimi"));
const Kollej = lazy(() => import("./kollej/Kollej"));
const Garden = lazy(() => import("./garden/Garden"));
const AftaShkola = lazy(() => import("./aftashkola/AftaShkola"));
const Dukon = lazy(() => import("./dukon/Dukon"));
const Idora = lazy(() => import("./idora/Idora"));
const Ustalar = lazy(() => import("./ustalar/Ustalar"));
const Admenlar = lazy(() => import("./uquvmarkaz/Admenlar"));
const Uqtuvchilar = lazy(() => import("./uquvmarkaz/Uqtuvchilar"));
const UquvPlatformasi = lazy(() => import("./uquvmarkaz/UquvPlatformasi"));
const Darsliklar = lazy(() => import("./uquvBulimi/Darsliklar"));
const Nazoratchi = lazy(() => import("./uquvBulimi/Nazoratchi"));
const Fanlar = lazy(() => import("./uquvBulimi/Fanlar"));
const UqtuvchilarFormasi = lazy(() => import("./kollej/UqtuvchilarFormasi"));
const UquvchilarDavomadi = lazy(() => import("./kollej/UquvchilarDavomadi"));
const Xonalar = lazy(() => import("./kollej/Xonalar"));
const NazoratchiGarden = lazy(() => import("./garden/NazoratchiGarden"));
const QuriqchiGarden = lazy(() => import("./garden/QuriqchiGarden"));
const SotuvchiGarden = lazy(() => import("./garden/SotuvchiGarden"));
const Moshinalar = lazy(() => import("./aftashkola/Moshinalar"));
const Nozosozlar = lazy(() => import("./aftashkola/Nozosozlar"));
const Texniklar = lazy(() => import("./aftashkola/Texniklar"));
const Iphone = lazy(() => import("./dukon/Iphone"));
const Sansung = lazy(() => import("./dukon/Sansung"));
const Telefon = lazy(() => import("./dukon/Telefon"));
const IdoraXodimi = lazy(() => import("./idora/IdoraXodimi"));
const Raxbar = lazy(() => import("./idora/Raxbar"));
const Xaydovchilar = lazy(() => import("./idora/Xaydovchilar"));
const BoshUsta =lazy (()=>import ("./ustalar/BoshUsta"))
const UstaAnjomlari = lazy(() => import("./ustalar/UstaAnjomlari"));
const YordamchiUsta = lazy(() => import("./ustalar/YordamchiUsta"));

const Home = () => {
  return (
    <div className="dashbord">
      <div className="sidibar">
        <h2>Dashbord</h2>
        <div className=" container">
          <div>
            <ul>
              <li>
                <NavLink to={"/"}>Uquvmarkaz</NavLink>
              </li>
              <li>
                <NavLink to={"/uquvBulimi"}>UquvBulimi</NavLink>
              </li>
              <li>
                <Link to={"/kollej"}>Kollej</Link>
              </li>
              <li>
                <NavLink to={"/gardens"}>Gardens</NavLink>
              </li>
              <li>
                <NavLink to={"/aftaShkola"}>AftaShkola</NavLink>
              </li>
              <li>
                <NavLink to={"/dukon"}>dukon</NavLink>
              </li>
              <li>
                <NavLink to={"/idora"}>Idora</NavLink>
              </li>
              <li>
                <NavLink to={"/ustalar"}>Ustalar</NavLink>
              </li>
            </ul>
          </div>
          <div>
            <Suspense fallback={<div>Loading</div>}>
              {useRoutes([
                {
                  path: "/",
                  element: <Uquvmarkaz />,
                  children: [
                    {
                      index: true,
                      element: <Uquvmarkaz />,
                    },
                    {
                      path: "admenlar",
                      element: <Admenlar />,
                    },
                    {
                      path: "uqtuvchilar",
                      element: <Uqtuvchilar />,
                    },
                    {
                      path: "uquvPlatformasi",
                      element: <UquvPlatformasi />,
                    },
                  ],
                },
                {
                  path: "/uquvBulimi",
                  element: <UquvBulimi />,
                  children: [
                    {
                      index: true,
                      element: <UquvBulimi />,
                    },
                    {
                      path: "darsliklar",
                      element: <Darsliklar />,
                    },
                    {
                      path: "nazoratchi",
                      element: <Nazoratchi />,
                    },
                    {
                      path: "fanlar",
                      element: <Fanlar />,
                    },
                  ],
                },
                {
                  path: "/kollej",
                  element: <Kollej />,
                  children: [
                    {
                      index: true,
                      element: <Kollej />,
                    },
                    {
                      path: "uqtuvchilarFormasi",
                      element: <UqtuvchilarFormasi />,
                    },
                    {
                      path: "uquvchilarDavomadi",
                      element: <UquvchilarDavomadi />,
                    },
                    {
                      path: "xonalar",
                      element: <Xonalar />,
                    },
                  ],
                },
                {
                  path: "/gardens",
                  element: <Garden />,
                  children: [
                    {
                      index: true,
                      element: <Garden />,
                    },
                    {
                      path: "nazoratchiGarden",
                      element: <NazoratchiGarden />,
                    },
                    {
                      path: "quriqchiGarden",
                      element: <QuriqchiGarden />,
                    },
                    {
                      path: "sotuvchiGarden",
                      element: <SotuvchiGarden />,
                    },
                  ],
                },
                {
                  path: "/aftaShkola",
                  element: <AftaShkola />,
                  children: [
                    {
                      index: true,
                      element: <AftaShkola />,
                    },
                    {
                      path: "moshinalar",
                      element: <Moshinalar />,
                    },
                    {
                      path: "nozosozlar",
                      element: <Nozosozlar />,
                    },
                    {
                      path: "texniklar",
                      element: <Texniklar />,
                    },
                  ],
                },
                {
                  path: "/dukon",
                  element: <Dukon />,
                  children: [
                    {
                      index: true,
                      element: <Dukon />,
                    },
                    {
                      path: "iphone",
                      element: <Iphone />,
                    },
                    {
                      path: "sansung",
                      element: <Sansung />,
                    },
                    {
                      path: "telefon",
                      element: <Telefon />,
                    },
                  ],
                },
                {
                  path: "/idora",
                  element: <Idora />,
                  children: [
                    {
                      index: true,
                      element: <Idora />,
                    },
                    {
                      path: "idoraXodimi",
                      element: <IdoraXodimi />,
                    },
                    {
                      path: "raxbar",
                      element: <Raxbar />,
                    },
                    {
                      path: "xaydovchilar",
                      element: <Xaydovchilar />,
                    },
                  ],
                },
                {
                  path: "/ustalar",
                  element: <Ustalar />,
                  children: [
                    {
                      index: true,
                      element: <Ustalar />,
                    },
                    {
                      path: "boshUsta",
                      element: <BoshUsta />,
                    },
                    {
                      path: "ustaAnjomlari",
                      element: <UstaAnjomlari />,
                    },
                    {
                      path: "yordamchiUsta",
                      element: <YordamchiUsta />,
                    },
                  ],
                },
              ])}
            </Suspense>
          </div>
        </div>
      </div>
      <div className="navbar"></div>
    </div>
  );
};

export default Home;
