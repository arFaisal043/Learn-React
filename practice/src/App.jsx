import React from 'react';
import Counter from './components/Counter';
import Cards from './components/Cards';
import Navbar from './components/Navbar';
import { Route, Routes } from "react-router-dom";
import Api_Call from './components/Api_Call';
import HomePage from './components/HomePage';
import Form1 from './components/Form1';

const App = () => {

  const projectData = [
    {
      image: "https://ln.run/ONHm3",
      title: "Portfolio Website",
      description:
        "A personal portfolio built with React and Tailwind CSS to showcase projects.",
      github: "Github",
      link: "Live",
    },
    {
      image: "https://ln.run/ONHm3",
      title: "E-Commerce App",
      description:
        "Full-stack shopping platform with cart, payment, and admin dashboard.",
      github: "Github",
      link: "Live",
    },
    {
      image: "https://ln.run/ONHm3",
      title: "Weather Dashboard",
      description:
        "Real-time weather app using OpenWeather API with location search.",
      github: "Github",
      link: "Live",
    },
    {
      image: "https://ln.run/ONHm3",
      title: "Task Manager",
      description:
        "A productivity app for managing daily tasks with drag-and-drop support.",
      github: "Github",
      link: "Live",
    },
    {
      image: "https://ln.run/ONHm3",
      title: "Blog Platform",
      description:
        "Markdown-based blogging site with authentication and comment system.",
      github: "Github",
      link: "Live",
    },
  ];

  return (
    <div>

      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/card" element={
          projectData.map((val, idx) => {
            return (
              <Cards
                key={idx}
                image={val?.image}
                title={val?.title}
                description={val?.description}
                github={val?.github}
                link={val?.link}
              />
            )
          })
        } />
        <Route path="/api" element={<Api_Call />}/>
        <Route path="/form" element={<Form1 />}/>
      </Routes>
    </div>
  );
};

export default App;