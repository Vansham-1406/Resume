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
  faArrowUp,
} from "@fortawesome/free-solid-svg-icons";

// TYPE SCRIPT
import Typed from "react-typed";

// Nav bar scrollspy
import Scrollspy from "react-scrollspy";

const App = () => {
  // TYPE SCRIPT
  const textLines = ["Web Developer", "Programmer"];

  // USE STATES
  const [navBar, setNavBar] = useState(false);
  const [nav, setNav] = useState();
  const [loading, setLoading] = useState(false);
  const [top, setTop] = useState(false);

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
    }, 5000);
  }, []);

  const arr = [
    // {
    //   name: "/assets/image/restaurant.png",
    //   id: "personal",
    //   link: "https://geritch-theta.vercel.app/",
    // },
    {
      name: "/assets/image/mailiefy.png",
      id: "personal",
      link: "https://github.com/Vansham-1406/mail_server",
    },
    {
      name: "/assets/image/QueryOverflow.png",
      id: "college",
      link: "https://github.com/Vansham-1406/QueryOverflow",
    },
    // {
    //   name: "/assets/image/crypifo.png",
    //   id: "college",
    //   link: "https://crypifo.vercel.app/",
    // },
    {
      name: "/assets/image/openai.png",
      id: "college",
      link: "https://openai-phi-eosin.vercel.app/",
    },
  ];

  window.addEventListener("scroll", () => {
    if (window.scrollY > 250) {
      setTop(true);
    } else {
      setTop(false);
    }
  });

  console.log("top", top);
  useEffect(() => {
    setProt("all");
  }, []);

  const [prot, setProt] = useState("all");
  return (
    <div>
      {loading ? (
        <div className="loader">
          <svg
            id="logo"
            height="70"
            viewBox="0 0 618 70"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M69.216 1.60801L45.312 69H24.768L0.864014 1.60801H18.336L35.04 52.488L51.84 1.60801H69.216Z"
              stroke="white"
              stroke-width="5"
            />
            <path
              d="M138.373 57.096H113.221L109.189 69H92.0048L116.389 1.60801H135.397L159.781 69H142.405L138.373 57.096ZM134.149 44.424L125.797 19.752L117.541 44.424H134.149Z"
              stroke="white"
              stroke-width="5"
            />
            <path
              d="M247.834 69H231.418L203.962 27.432V69H187.546V1.60801H203.962L231.418 43.368V1.60801H247.834V69Z"
              stroke="white"
              stroke-width="5"
            />
            <path
              d="M304.461 69.672C299.533 69.672 295.117 68.872 291.213 67.272C287.309 65.672 284.173 63.304 281.805 60.168C279.501 57.032 278.285 53.256 278.157 48.84H295.629C295.885 51.336 296.749 53.256 298.221 54.6C299.693 55.88 301.613 56.52 303.981 56.52C306.413 56.52 308.333 55.976 309.741 54.888C311.149 53.736 311.853 52.168 311.853 50.184C311.853 48.52 311.277 47.144 310.125 46.056C309.037 44.968 307.661 44.072 305.997 43.368C304.397 42.664 302.093 41.864 299.085 40.968C294.733 39.624 291.181 38.28 288.429 36.936C285.677 35.592 283.309 33.608 281.325 30.984C279.341 28.36 278.349 24.936 278.349 20.712C278.349 14.44 280.621 9.54401 285.165 6.02401C289.709 2.44001 295.629 0.64801 302.925 0.64801C310.349 0.64801 316.333 2.44001 320.877 6.02401C325.421 9.54401 327.853 14.472 328.173 20.808H310.413C310.285 18.632 309.485 16.936 308.013 15.72C306.541 14.44 304.653 13.8 302.349 13.8C300.365 13.8 298.765 14.344 297.549 15.432C296.333 16.456 295.725 17.96 295.725 19.944C295.725 22.12 296.749 23.816 298.797 25.032C300.845 26.248 304.045 27.56 308.397 28.968C312.749 30.44 316.269 31.848 318.957 33.192C321.709 34.536 324.077 36.488 326.061 39.048C328.045 41.608 329.037 44.904 329.037 48.936C329.037 52.776 328.045 56.264 326.061 59.4C324.141 62.536 321.325 65.032 317.613 66.888C313.901 68.744 309.517 69.672 304.461 69.672Z"
              stroke="white"
              stroke-width="5"
            />
            <path
              d="M417.851 1.60801V69H401.435V41.256H375.899V69H359.483V1.60801H375.899V28.008H401.435V1.60801H417.851Z"
              stroke="white"
              stroke-width="5"
            />
            <path
              d="M491.998 57.096H466.846L462.814 69H445.63L470.014 1.60801H489.022L513.406 69H496.03L491.998 57.096ZM487.774 44.424L479.422 19.752L471.166 44.424H487.774Z"
              stroke="white"
              stroke-width="5"
            />
            <path
              d="M617.491 1.60801V69H601.075V28.584L586.003 69H572.755L557.587 28.488V69H541.171V1.60801H560.563L579.475 48.264L598.195 1.60801H617.491Z"
              stroke="white"
              stroke-width="5"
            />
          </svg>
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
                    vanshamaggarwal6
                  </a>
                </li>
                <li>
                  <span className="navbar-font">
                    <FontAwesomeIcon icon={faHouse} />
                  </span>
                  <a href="#HI">44, Gobind Nagar, Ambala Cantt</a>
                </li>
              </ul>
              <a href="https://www.linkedin.com/in/vansham-aggarwal-a0223a22b/">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="30"
                  height="30"
                  fill="currentColor"
                  className="bi bi-linkedin linkedin"
                  viewBox="0 0 16 16"
                >
                  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
                </svg>
              </a>
            </div>
          </div>
          {/* END OF NAVBAR  */}

          {/* START OF HOME SECTION  */}
          <div className="home-banner">
            {top && (
              <div className="top">
                <a href="#home">
                  <button>
                    <FontAwesomeIcon icon={faArrowUp} className="arrow" />
                  </button>
                </a>
              </div>
            )}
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
                <a href="/assets/image/vanshamaggarwal6@gmail.com.pdf">
                  <button>Download CV</button>
                </a>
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
                    I am Vansham Aggarwal, a seasoned web developer with a
                    lifelong passion for creating captivating online
                    experiences. I firmly believe that a website's true value is
                    unlocked when it resonates with its audience.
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
                          <a href="https://vansham.online">
                            https://vansham.online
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
                    As a Front-End Developer, I specialize in creating
                    captivating user interfaces and interactive web
                    applications. My skills encompass HTML, CSS, and Bootstrap,
                    enabling me to design visually appealing and engaging
                    experiences.
                  </p>
                </div>
                <div className="box1">
                  <FontAwesomeIcon icon={faCode} className="skill-font" />
                  <h1>Back-End Developer</h1>
                  <p>
                    In my role as a Back-End Developer, I am dedicated to
                    building robust and efficient web applications using the
                    MERN stack and GraphQL. My expertise lies in developing
                    server-side functionality within the MERN stack (MongoDB,
                    Express, React, Node.js), providing users with a responsive
                    and data-rich experience.
                  </p>
                </div>
                <div className="box1">
                  <FontAwesomeIcon icon={faCode} className="skill-font" />
                  <h1>Programmer</h1>
                  <p>
                    As a versatile Programmer, I bring my expertise in C++ to
                    the table, allowing for the creation of diverse software
                    applications. My skill set covers problem-solving and
                    algorithmic proficiency, with a particular focus on C++ for
                    data structure implementation.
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
                  <h3>2009 - 2019</h3>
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
                <img src="assets/image/blog.jpeg" alt="Blog Page" />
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
                  &copy; 2022 All Rights Reserved By{" "}
                  <a href="https://vansham.online">Vansham Aggarwal</a>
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
