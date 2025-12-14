import type { Education } from "../../../data/user.type";

const EducationTemplate = (education: Education[]) => (
  <section className="education" id="education">
    <div className="education__container">
      {/* Section Header */}
      <div className="education__header">
        <h2 className="education__title">Education</h2>
        <p className="education__subtitle">
          My academic journey and qualifications
        </p>
      </div>

      {/* Timeline */}
      <div className="education__timeline">
        {education.map((edu, index) => (
          <div key={edu.level} className="education__item">
            {/* Timeline Line & Dot */}
            <div className="education__timeline-line">
              <div className="education__timeline-dot">
                <svg className="education__icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
              </div>
              {index !== education.length - 1 && (
                <div className="education__timeline-connector"></div>
              )}
            </div>

            {/* Content Card */}
            <div className="education__card">
              <div className="education__card-header">
                <div className="education__card-title-group">
                  <h3 className="education__level">{edu.level}</h3>
                  {edu.branch && (
                    <span className="education__branch">{edu.branch}</span>
                  )}
                </div>
                <span className="education__year">{edu.year}</span>
              </div>

              <div className="education__card-body">
                <div className="education__institute">
                  <svg className="education__institute-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  {edu.institute}
                </div>

                {edu.grade && (
                  <div className="education__grade">
                    <svg className="education__grade-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    <span className="education__grade-label">Grade:</span>
                    <span className="education__grade-value">{edu.grade}</span>
                  </div>
                )}

                {edu.description && (
                  <p className="education__description">{edu.description}</p>
                )}
              </div>

              {/* Decorative Gradient Border */}
              <div className="education__card-gradient"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default EducationTemplate;