import React, { useState } from "react";
import "./App.css";
import { FiSearch, FiShoppingCart } from "react-icons/fi";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

const courseCatalog = [
  {
    id: 1,
    title: "Micro MBA: Business Foundations",
    category: "Business",
    duration: "2h 20m",
    price: 49,
    summary: "Build strategy, operations, and finance in a fast track.",
    image: "https://picsum.photos/seed/nextskill-1/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 2,
    title: "Strategic Planning in 120 Minutes",
    category: "Business",
    duration: "2h 00m",
    price: 39,
    summary: "Turn annual goals into a focused 90-day execution plan.",
    image: "https://picsum.photos/seed/nextskill-2/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 3,
    title: "Finance for Non-Finance Managers",
    category: "Business",
    duration: "2h 45m",
    price: 55,
    summary: "Read balance sheets, forecast cash, and control spend.",
    image: "https://picsum.photos/seed/nextskill-3/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 4,
    title: "Operations Playbook: Lean Processes",
    category: "Business",
    duration: "1h 50m",
    price: 35,
    summary: "Map workflows, remove waste, and improve delivery speed.",
    image: "https://picsum.photos/seed/nextskill-4/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 5,
    title: "Customer Success Foundations",
    category: "Business",
    duration: "1h 40m",
    price: 29,
    summary: "Create onboarding, success plans, and renewal rhythms.",
    image: "https://picsum.photos/seed/nextskill-5/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 6,
    title: "Sales Pipeline Management",
    category: "Business",
    duration: "2h 10m",
    price: 42,
    summary: "Build a repeatable pipeline and close deals faster.",
    image: "https://picsum.photos/seed/nextskill-6/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 7,
    title: "Brand Positioning Sprint",
    category: "Marketing",
    duration: "1h 55m",
    price: 38,
    summary: "Craft a clear value promise and competitive narrative.",
    image: "https://picsum.photos/seed/nextskill-7/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 8,
    title: "SEO Quickstart: Rank Faster",
    category: "Marketing",
    duration: "2h 05m",
    price: 33,
    summary: "Fix technical and content SEO in a single sprint.",
    image: "https://picsum.photos/seed/nextskill-8/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 9,
    title: "Email Marketing Automation",
    category: "Marketing",
    duration: "2h 30m",
    price: 44,
    summary: "Build lifecycle campaigns, segmentation, and reporting.",
    image: "https://picsum.photos/seed/nextskill-9/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 10,
    title: "Growth Experiments Lab",
    category: "Marketing",
    duration: "2h 15m",
    price: 41,
    summary: "Run growth tests from insight to measurable impact.",
    image: "https://picsum.photos/seed/nextskill-10/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 11,
    title: "Paid Social Ads Accelerator",
    category: "Marketing",
    duration: "1h 45m",
    price: 36,
    summary: "Launch high-performing social ads with proven checklists.",
    image: "https://picsum.photos/seed/nextskill-11/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 12,
    title: "Content Strategy for B2B",
    category: "Marketing",
    duration: "2h 00m",
    price: 34,
    summary: "Plan a content engine that converts B2B leads.",
    image: "https://picsum.photos/seed/nextskill-12/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 13,
    title: "AI Prompting for Business",
    category: "Technology",
    duration: "1h 25m",
    price: 29,
    summary: "Use AI prompts to speed research, planning, and writing.",
    image: "https://picsum.photos/seed/nextskill-13/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 14,
    title: "No-Code Automation with Zapier",
    category: "Technology",
    duration: "2h 10m",
    price: 39,
    summary: "Automate workflows without writing code.",
    image: "https://picsum.photos/seed/nextskill-14/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 15,
    title: "Data Dashboards with Looker Studio",
    category: "Technology",
    duration: "2h 40m",
    price: 46,
    summary: "Build decision-ready dashboards for teams.",
    image: "https://picsum.photos/seed/nextskill-15/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 16,
    title: "GA4 for Ecommerce Insights",
    category: "Technology",
    duration: "2h 05m",
    price: 37,
    summary: "Track funnels and revenue with modern analytics.",
    image: "https://picsum.photos/seed/nextskill-16/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 17,
    title: "Product Analytics with Mixpanel",
    category: "Technology",
    duration: "2h 50m",
    price: 48,
    summary: "Measure activation, retention, and monetization.",
    image: "https://picsum.photos/seed/nextskill-17/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 18,
    title: "Python for Business Reports",
    category: "Technology",
    duration: "2h 55m",
    price: 52,
    summary: "Automate reporting with data templates and scripts.",
    image: "https://picsum.photos/seed/nextskill-18/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 19,
    title: "Cloud Basics: AWS for Teams",
    category: "Technology",
    duration: "2h 15m",
    price: 40,
    summary: "Understand cloud services and cost fundamentals.",
    image: "https://picsum.photos/seed/nextskill-19/600/400",
    isFavorite: false,
    inCart: false,
  },
  {
    id: 20,
    title: "Cybersecurity Essentials for Teams",
    category: "Technology",
    duration: "1h 35m",
    price: 32,
    summary: "Protect data and teams with practical security basics.",
    image: "https://picsum.photos/seed/nextskill-20/600/400",
    isFavorite: false,
    inCart: false,
  },
];

const categoryOptions = ["All", "Business", "Marketing", "Technology"];
const focusAreas = [
  "Leadership",
  "Sales",
  "Growth",
  "Ads",
  "Analytics",
  "AI",
  "Product",
  "Operations",
];

function App() {
  const [courses, setCourses] = useState(courseCatalog);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const toggleFavorite = (id) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === id
          ? { ...course, isFavorite: !course.isFavorite }
          : course
      )
    );
  };

  const toggleCart = (id) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === id ? { ...course, inCart: !course.inCart } : course
      )
    );
  };

  const favoriteCount = courses.filter((course) => course.isFavorite).length;
  const cartCount = courses.filter((course) => course.inCart).length;
  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      activeCategory === "All" || course.category === activeCategory;
    if (!normalizedSearch) {
      return matchesCategory;
    }
    const matchesSearch =
      course.title.toLowerCase().includes(normalizedSearch) ||
      course.summary.toLowerCase().includes(normalizedSearch);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <header className="site-header">
        <div className="logo">
          <span className="logo-mark">NS</span>
          <div>
            <p className="logo-title">NextSkill</p>
            <p className="logo-subtitle">Mini & micro courses</p>
          </div>
        </div>
        <nav className="nav-links">
          <a href="#courses">Courses</a>
          <a href="#pricing">Pricing</a>
          <a href="#certificates">Certificates</a>
        </nav>
        <div className="header-actions">
          <label className="search">
            <FiSearch />
            <input
              type="text"
              placeholder="Search courses"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>
          <div className="header-icons">
            <div className="count-pill" aria-label="Favorites count">
              <AiOutlineHeart />
              <span>{favoriteCount}</span>
            </div>
            <div className="count-pill" aria-label="Cart count">
              <FiShoppingCart />
              <span>{cartCount}</span>
            </div>
          </div>
          <button className="cta" type="button">
            Join for free
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">Mini & micro courses (1-3 hours)</p>
            <h1>Build job-ready skills with NextSkill</h1>
            <p className="hero-copy">
              Short, focused courses in business, marketing, and technology.
              Buy a single course, subscribe monthly, or add a paid certificate
              after training.
            </p>
            <div className="hero-actions">
              <button className="primary" type="button">
                Browse courses
              </button>
              <button className="ghost" type="button">
                See subscription
              </button>
            </div>
            <div className="hero-stats">
              <div>
                <strong>1-3h</strong>
                <span>per course</span>
              </div>
              <div>
                <strong>20+</strong>
                <span>micro courses</span>
              </div>
              <div>
                <strong>Paid</strong>
                <span>certificates</span>
              </div>
            </div>
          </div>
          <div className="hero-card" id="certificates">
            <p className="hero-card-label">Certificates</p>
            <h3>Earn a shareable certificate</h3>
            <p>
              Complete any course and unlock a paid certificate to prove your
              skills and boost your profile.
            </p>
            <button className="ghost-light" type="button">
              Explore certificate options
            </button>
          </div>
        </section>

        <section className="plans" id="pricing">
          <div className="section-header">
            <div>
              <p className="eyebrow">Flexible payments</p>
              <h2>Choose how you want to learn</h2>
            </div>
            <p className="section-copy">
              Buy a single course, unlock everything with a monthly
              subscription, or add a certificate once you finish training.
            </p>
          </div>
          <div className="plan-grid">
            <article className="plan-card">
              <h3>Single course</h3>
              <p>Own a course forever with instant access.</p>
              <div className="plan-price">$29 - $55</div>
              <ul>
                <li>1-3 hour micro courses</li>
                <li>Downloadable resources</li>
                <li>Learn at your pace</li>
              </ul>
            </article>
            <article className="plan-card highlighted">
              <h3>Monthly subscription</h3>
              <p>Unlimited learning across all categories.</p>
              <div className="plan-price">$19 / month</div>
              <ul>
                <li>Access all courses</li>
                <li>New drops every week</li>
                <li>Cancel anytime</li>
              </ul>
            </article>
            <article className="plan-card">
              <h3>Certificate add-on</h3>
              <p>After completion, purchase a verified certificate.</p>
              <div className="plan-price">$15 each</div>
              <ul>
                <li>Shareable credential</li>
                <li>LinkedIn-ready badge</li>
                <li>Available after training</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="catalog" id="courses">
          <aside className="sidebar">
            <div className="sidebar-block">
              <h4>Categories</h4>
              <ul className="category-list">
                {categoryOptions.map((category) => (
                  <li key={category}>
                    <button
                      type="button"
                      className={`category-button ${
                        activeCategory === category ? "active" : ""
                      }`}
                      onClick={() => setActiveCategory(category)}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sidebar-block">
              <h4>Focus areas</h4>
              <div className="tag-list">
                {focusAreas.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="sidebar-block certification-note">
              <h4>Certificates</h4>
              <p>
                Certificates are available as a paid add-on after you complete
                a course.
              </p>
            </div>
          </aside>

          <div className="course-section">
            <div className="section-header compact">
              <div>
                <p className="eyebrow">Popular courses</p>
                <h2>Top picks this month</h2>
              </div>
              <p className="section-copy">
                Showing {filteredCourses.length} courses in{" "}
                {activeCategory === "All" ? "all categories" : activeCategory}.
              </p>
            </div>

            <div className="course-grid">
              {filteredCourses.map((course) => (
                <article className="course-card" key={course.id}>
                  <div className="course-image">
                    <img src={course.image} alt={`${course.title} cover`} />
                    <span className="badge">{course.category}</span>
                  </div>
                  <div className="course-body">
                    <h3>{course.title}</h3>
                    <p className="course-summary">{course.summary}</p>
                    <div className="course-meta">
                      <span>{course.duration}</span>
                      <span>${course.price}</span>
                    </div>
                    <div className="course-actions">
                      <button
                        type="button"
                        className={`action-button ${
                          course.isFavorite ? "active" : ""
                        }`}
                        aria-pressed={course.isFavorite}
                        onClick={() => toggleFavorite(course.id)}
                      >
                        {course.isFavorite ? <AiFillHeart /> : <AiOutlineHeart />}
                        {course.isFavorite ? "Saved" : "Save"}
                      </button>
                      <button
                        type="button"
                        className={`action-button ${
                          course.inCart ? "active" : ""
                        }`}
                        aria-pressed={course.inCart}
                        onClick={() => toggleCart(course.id)}
                      >
                        <FiShoppingCart />
                        {course.inCart ? "In cart" : "Add to cart"}
                      </button>
                    </div>
                    <span className="certificate-pill">
                      Paid certificate available
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <strong>NextSkill</strong>
          <p>Mini & micro courses in business, marketing, and technology.</p>
        </div>
        <div className="footer-links">
          <a href="#courses">Courses</a>
          <a href="#pricing">Pricing</a>
          <a href="#certificates">Certificates</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
