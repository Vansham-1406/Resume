import React, { useState, useEffect } from "react";

// FOR CSS
import "./App.css";
import "./responsive.css";

// FOR ANIMATED CSS
import "animate.css";

// FOR FONT AWESOME
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMobileButton,
  faEnvelope,
  faHouse,
  faCode,
  faArrowUp
} from "@fortawesome/free-solid-svg-icons";

// TYPE SCRIPT
import Typed from "react-typed";

// Nav bar scrollspy
import Scrollspy from "react-scrollspy";

// Preloader

import { RingLoader} from "react-spinners";

const App = () => {
  // TYPE SCRIPT
  const textLines = ["Web Developer", "Programmer"];

  // USE STATES
  const [navBar, setNavBar] = useState(false);
  const [nav, setNav] = useState();
  const [loading, setLoading] = useState(false);
  const [top, setTop] = useState(false)

  // CHANGE BACKGROUND COLOR ON SCROLL

  const changeBackground = () => {
    if (window.scrollY >= 90) {
      setNav(true);
    } else {
      setNav(false);
    }
  };

  useEffect(() => {
    changeBackground();
    window.addEventListener("scroll", changeBackground);
  });

  useEffect(() => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 4000);
  }, []);

  const arr = [
    {
      name: "/assets/image/history.png",
      id: "college",
      link: "https://www.crypifo.live",
    },
    {
      name: "/assets/image/resume.png",
      id: "personal",
      link: "https://www.crypifo.live",
    },
    {
      name: "/assets/image/mail.png",
      id: "personal",
      link: "https://www.crypifo.live",
    },
  ];

  window.addEventListener("scroll",()=>
  {
    if(window.scrollY>250)
    {
      setTop(true)
    }
    else
    {
      setTop(false)
    }
  } )
      
  console.log('top', top)
  useEffect(() => {
    setProt("all");
  }, []);

  const [prot, setProt] = useState("all");
  return (
    <div>
      {loading ? (
        <div className="loader">
          <RingLoader
            color={'#28E278'}
            loading={loading}
            size={150}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        </div>
      ) : (
        <div className="index">
          {/* START OF NAVBAR  */}
          <div className={navBar ? "navbar-expand" : "navbar"}>
            <div className="navbar-image" id="HI">
              <img
                src="/assets/image/logo.png"
                alt="logo"
                className="navbar-logo"
              />
            </div>
            <div></div>
            <div className="navbar-text">
              <Scrollspy
                items={[
                  "home",
                  "about",
                  "skills",
                  "portfolio",
                  "education",
                  "blog",
                ]}
                currentClassName="active"
              >
                <li>
                  <a href="#home">HOME</a>
                </li>
                <li>
                  <a href="#about">ABOUT</a>
                </li>
                <li>
                  <a href="#skills">SKILLS</a>
                </li>
                <li>
                  <a href="#portfolio">PORTFOLIO</a>
                </li>
                <li>
                  <a href="#education">EDUCATION</a>
                </li>
                <li>
                  <a href="#blog">BLOG</a>
                </li>
              </Scrollspy>
            </div>

            <div className="navbar-contact">
              <ul>
                <li>
                  {" "}
                  <FontAwesomeIcon
                    icon={faMobileButton}
                    className="navbar-font"
                  />
                  <a href="tel:+918095210000">+91 8095210000</a>
                </li>

                <li>
                  <FontAwesomeIcon icon={faEnvelope} className="navbar-font" />
                  <a href="mailto:vanshamaggarwal6@gmail.com">
                    vanshamaggarwal
                  </a>
                </li>
                <li>
                  <span className="navbar-font">
                    <FontAwesomeIcon icon={faHouse} />
                  </span>
                  <a href="#HI">44, Gobind Nagar, Ambala Cantt</a>
                </li>
              </ul>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                fill="currentColor"
                className="bi bi-linkedin linkedin animate__swing animate__delay-2s"
                viewBox="0 0 16 16"
              >
                <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
              </svg>
            </div>
          </div>
          {/* END OF NAVBAR  */}

          {/* START OF HOME SECTION  */}
          <div className="home-banner">
          {
            top &&
            <div className="top">
                  <a href="#home"><button><FontAwesomeIcon icon={faArrowUp} className="arrow"/></button></a>
            </div>
          }
            <div className="home" id="home">
              {/* START OF NAVBAR FOR SMALL DEVICE  */}
              <div
                className={
                  nav ? "navbar-phone navbar-background " : "navbar-phone"
                }
              >
                {" "}
                <img
                  src="/assets/image/logo.png"
                  alt="logo"
                  className="responsive-logo"
                />
                <div
                  className={navBar === true ? "toggle" : "hamburger"}
                  onClick={() => {
                    setNavBar(!navBar);
                  }}
                >
                  <div className="line1"></div>
                  <div className="line2"></div>
                  <div className="line3"></div>
                </div>
              </div>
              {/* END OF NAVBAR FOR SMALL DEVICE  */}

              <div className="text">
                <h1>Hello, I'm Vansham</h1>
                <h5>
                  I'm a{" "}
                  <span className="text-color">
                    <Typed
                      strings={textLines}
                      backSpeed={100}
                      startDelay={2000}
                      typeSpeed={200}
                      loop={true}
                      cursorChar={"_"}
                    />
                  </span>
                </h5>
                <p>
                  I'm a web designer and developer based in India. I love to
                  code from scratch and bring ideas to life.
                </p>
                <button>Download CV</button>
              </div>

              <div>
                <img
                  src="/assets/image/vansham.png"
                  alt="Vansham Aggarwal"
                  className="home-image"
                />
              </div>
            </div>

            {/* END OF HOME SECTION  */}

            {/* START OF ABOUT SECTION  */}

            <div className="about" id="about">
              <div className="about-section">
                <img
                  src="assets/image/vansham12.jpeg"
                  alt="Vansham Aggarwal"
                  className="about-image"
                />

                <div className="about-text">
                  <h1>About Me</h1>
                  <p className="about-para1">
                    Hello guys, I am Vansham Aggarwal. I have been fond of
                    making websites since my childhood.
                  </p>

                  <p className="about-para2">
                    "Websites without visitor is like a ship lost in a horizon".
                    Your website must look good if you want to create a good
                    impression in front of your visitor.
                  </p>
                  <h4>Basic Info</h4>

                  <table className="about-table" cellSpacing="20px">
                    <tbody>
                      <tr>
                        <td>Date of Birth : </td>
                        <td>14 June 2003</td>
                      </tr>
                      <tr>
                        <td>Phone no. : </td>
                        <td>
                          <a href="tel:+918095210000">+91 8095210000</a>
                        </td>
                      </tr>
                      <tr>
                        <td>Email : </td>
                        <td>
                          <a href="mailto:vanshamaggarwal6@gmail.com">
                            vanshamaggarwal6@gmail.com
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <td>Address : </td>
                        <td>44, Gobind Nagar</td>
                      </tr>
                      <tr>
                        <td>Website : </td>
                        <td>
                          <a href="https://www.vansham.me/">
                            https://www.vansham.me/
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* END OF ABOUT SECTION  */}

            {/* START OF SKILLS SECTION  */}

            <div className="skill" id="skills">
              <h1>Skills</h1>
              <p>
                Skills are the expertise or talent needed in order to do a job
                or task. Job skills allow you to do a particular job and life
                skills help you through everyday tasks.
              </p>
              <div className="box">
                <div className="box1">
                  <FontAwesomeIcon icon={faCode} className="skill-font" />
                  <h1>Front-End Developer</h1>
                  <p>
                    I use HTML, CSS, and JavaScript and some powerful frameworks
                    to code the website and web app designs created by web
                    designers.
                  </p>
                </div>
                <div className="box1">
                  <FontAwesomeIcon icon={faCode} className="skill-font" />
                  <h1>Back-End Developer</h1>
                  <p>
                    I use PHP, MYSQL as by backend database and some powerful
                    framework like ajax to keep the data safe.
                  </p>
                </div>
                <div className="box1">
                  <FontAwesomeIcon icon={faCode} className="skill-font" />
                  <h1>Programmer</h1>
                  <p>
                    I use C, C++, C# language and I am learning unity for making
                    games in 2D and 3D, I am using C++ for data structure and
                    algorithm.
                  </p>
                </div>
              </div>
            </div>

            {/* END OF SKILLS SECTION  */}

            {/* START OF PORTFOLIO SECTION  */}

            <div className="portfolio" id="portfolio">
              <h1>Portfolio</h1>
              <p>
                Portfolio is certain to make you available and searchable for
                new clients. It lets your potential employers find you the
                moment they get round to using a search engine or looking
                through candidates.
              </p>
              <div className="port-but">
                <button
                  value={"all"}
                  onClick={(e) => {
                    setProt("all");
                  }}
                  className={prot === "all" ? "act" : ""}
                >
                  All
                </button>
                <button
                  value={"college"}
                  onClick={(e) => {
                    setProt("college");
                  }}
                  className={prot === "college" ? "act" : ""}
                >
                  College
                </button>
                <button
                  value={"personal"}
                  onClick={(e) => {
                    setProt("personal");
                  }}
                  className={prot === "personal" ? "act" : ""}
                >
                  Personal
                </button>
              </div>
              <div>
                <div className="port-img">
                  {prot === "all"
                    ? arr.map((item, index) => (
                        <div key={index}>
                          <a href={item.link}>
                            <img
                              src={item.name}
                              alt="Vansham Aggarwal"
                              className="portfolio-image"
                            />
                          </a>
                        </div>
                      ))
                    : arr
                        .filter((it) => it.id === prot)
                        .map((item, index) => (
                          <div key={index}>
                            <a href={item.link}>
                              <img
                                src={item.name}
                                alt="Vansham Aggarwal"
                                className="portfolio-image"
                              />
                            </a>
                          </div>
                        ))}
                </div>
              </div>
            </div>

            {/* END OF PORTFOLIO SECTION  */}

            {/* START OF EDUCATION SECTION  */}
            <div className="skill" id="education">
              <h1>Education</h1>
              <p>
                Education is the process of facilitating learning, or the
                acquisition of knowledge, skills, values, morals, beliefs,
                habits, and personal development.
              </p>

              <div className="edu">
                <div className="edu-box">
                  <h1>The Oxford English School</h1>
                  <h3>2008 - 2018</h3>
                  <p>
                    I have studied in The Oxford English School from 1st to
                    10th. It is situated in Bangalore. It is special for sports
                    and studies.
                  </p>
                </div>
                <div className="edu-box">
                  <h1>Jain University</h1>
                  <h3>2019 - 2021</h3>
                  <p>
                    I have studied in Jain University for 11th and 12th. It is
                    situated in Bangalore. It is special for commerce studies
                    and also for cricket.
                  </p>
                </div>
                <div className="edu-box">
                  <h1>Chitkara University</h1>
                  <h3>2021 - 2024</h3>
                  <p>
                    I am studying in the Chitkara University for pre-Graduation.
                    It is situated in Punjab. It is special for all the subjects
                    which have good facilites with them.
                  </p>
                </div>
              </div>
            </div>

            {/* END OF EDUCATION SECTION  */}

            {/* START OF BLOG SECTION  */}
            <div className="portfolio" id="blog">
              <h1>Blog</h1>
              <p>
                A blog is a discussion or informational website published on the
                World Wide Web consisting of discrete, often informal
                diary-style text entries (posts).
              </p>

              <div className="blo">
                <img src="assets/image/blog.jpeg" alt="Blog Page"/>
                <div className="blog-box">
                  <h3>Font-Size</h3>
                  <h1>
                    How To Make a Responsive Web Page with Change in One Line?{" "}
                  </h1>
                  <p>
                    The best one can get with change in web page is that to make
                    the page responsive we need to take care of the font-size
                    type.
                  </p>
                  <h5>Read More</h5>
                </div>
              </div>
            </div>

            {/* END OF BLOG SECTION  */}
            {/* START OF FOOTER  */}

            <div className="footer">
              <div>
                <h2>
                  &copy; 2022 All Rights Reserved By <a href="https://www.vansham.me">Vansham Aggarwal</a>
                </h2>
              </div>
            </div>

            {/* END OF FOOTER  */}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
