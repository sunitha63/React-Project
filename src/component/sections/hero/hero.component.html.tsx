import type { Profile } from "../../../data/user.type";



const HeroTemplate = (profile: Profile) => {
  return (
    <section className="hero">
      <div className="hero__container">
        {/* Animated Background Elements */}
        <div className="hero__background">
          <div className="hero__circle hero__circle--1"></div>
          <div className="hero__circle hero__circle--2"></div>
          <div className="hero__circle hero__circle--3"></div>
        </div>

        {/* Profile Image with Gradient Border */}
        <div className="hero__image-wrapper">
          <div className="hero__image-border">
            <img 
              src={profile.photo} 
              alt={profile.name}
              className="hero__image"
            />
          </div>
          <div className="hero__status">
            <span className="hero__status-dot"></span>
            Available for work
          </div>
        </div>

        {/* Main Content */}
        <div className="hero__content">
          <div className="hero__greeting">
            👋 Hello, I'm
          </div>
          
          <h1 className="hero__name">
            {profile.name}
          </h1>

          <h2 className="hero__role">
            <span className="hero__role-text">{profile.role}</span>
          </h2>

          {profile.tagline && (
            <p className="hero__tagline">
              {profile.tagline}
            </p>
          )}

          <p className="hero__description">
            {profile.description}
          </p>

          {/* Contact Info */}
          {(profile.location || profile.email) && (
            <div className="hero__info">
              {profile.location && (
                <div className="hero__info-item">
                  <svg className="hero__info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {profile.location}
                </div>
              )}
              {profile.email && (
                <div className="hero__info-item">
                  <svg className="hero__info-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {profile.email}
                </div>
              )}
            </div>
          )}

          {/* CTA Buttons */}
          <div className="hero__actions">
            <a href="#projects" className="hero__button hero__button--primary">
              View My Work
              <svg className="hero__button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a href="#contact" className="hero__button hero__button--secondary">
              Get In Touch
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hero__scroll">
          <div className="hero__scroll-icon">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
          <span className="hero__scroll-text">Scroll Down</span>
        </div>
      </div>
    </section>
  );
};

export default HeroTemplate;