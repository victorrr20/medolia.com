export default function HomePage() {
  return (
    <>
      <section className="header-section">
        <header>
          <div className="header-container">

            <div className="logo-wrapper">
              <img src="/logo.jpg" alt="MEDOLIA logo" />
            </div>

            <nav className="nav-bar">
              <ul>
                <li> Home</li>
                <li> About Us</li>
                <li> Services</li>
                <li> Pages</li>
                <li> Blog</li>
                <li> Contact</li>
              </ul>
            </nav>

            <button className="header-btn" title="Get Appointment">Get Appointment</button>
          </div>
        </header>
      </section>

      <section className="landing-page-section">
        <div className="landing-bg">
          <div className="landing-page-content">

            <div className="side-content">
              <div className="title-session">
                Wish Your Happy Life
              </div>
              <h1>Personalized Care Healthier You</h1>
              <p>Experience personalized care tailored to your needs for a healthier, happier life. Expert medical guidance, compassionate support, and seamless</p>

              <div className="discover-more">
                <button className="btn" title="Discover More">Discover More</button>
                <div className="support">
                  <img src="/support.jpg" alt="" />
                  <div className="call-line">
                    <span>Call Us Anytime</span>
                    <h3>+00 123 456 67890</h3>
                  </div>
                </div>
              </div>
            </div>
            <div className="side-content right-content">
              <div className="img-container">
                <img src="/hero-img1.png" alt="" />
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="about-us-section">
        <div className="content-container">
          <div className="page-content">
            <div className="container">
              <div className="left">
                <div className="image-box"></div>
                <div className="card schedule">
                  <div className="title">Schedule Hours</div>
                  <div className="row">
                    <div>Mon - Thu</div>
                    <div>09:00 - 06:00</div>
                  </div>
                  <div className="row">
                    <div>Saturday</div>
                    <div>09:00 - 06:00</div>
                  </div>
                  <div className="row">
                    <div>Sunday</div>
                    <div>Off Day</div>
                  </div>
                </div>

                <div className="card patients">
                  <div className="circle">12K</div>
                  <div>Happy our Patients</div>
                </div>
              </div>

              <div className="right">
                <div className="tag">About Us</div>

                <div className="heading">
                  Revolutionizing Healthcare with Personalized Care
                </div>

                <div className="desc">
                  Transforms healthcare with personalized treatments advanced technology,
                  and compassionate care, ensuring a healthier
                </div>

                <div className="feature">
                  <div className="icon purple"></div>
                  <div>
                    <div className="f-title">Dedicated Healthcare Provider</div>
                    <div className="f-desc">
                      We provide personalized, cutting-edge medical care
                    </div>
                  </div>
                </div>

                <div className="feature">
                  <div className="icon pink"></div>
                  <div>
                    <div className="f-title">Comprehensive Dental Care</div>
                    <div className="f-desc">
                      We provide personalized, cutting-edge medical care
                    </div>
                  </div>
                </div>

                <div className="bottom">
                  <div className="btn">About more</div>

                  <div className="profile">
                    <div className="avatar"></div>
                    <div>
                      <div className="name">Anjelina Watson</div>
                      <div className="role">Managing Director</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>



      <section className="couter-section">
        <div className="content-container counter-wrapper">
          <div className="page-content">
            <div className="stats-container">
              <div className="stat-item">
                <div className="avatars">
                  <div className="avatar a1"></div>
                  <div className="avatar a2"></div>
                  <div className="avatar a3"></div>
                  <div className="avatar a4"></div>
                </div>
                <div className="text">
                  <div className="title">300+ Appointments</div>
                  <div className="subtitle">Successfully</div>
                </div>
              </div>

              <div className="divider"></div>

              {/* Block 2 */}
              <div className="stat-item center">
                <div className="big">200+</div>
                <div className="subtitle">Specialists Doctors</div>
              </div>

              <div className="divider"></div>

              {/* Block 3 */}
              <div className="stat-item center">
                <div className="big">50K</div>
                <div className="subtitle">Happy Customer</div>
              </div>

              <div className="divider"></div>

              {/* Block 4 */}
              <div className="stat-item center">
                <div className="big">152+</div>
                <div className="subtitle">Winning Awards</div>
              </div>
            </div>

          </div>
        </div>
      </section>



      <section className="services-section">
        <div className="content-container">
          <div className="page-content">


          </div>
        </div>
      </section>



    </>
  )
}