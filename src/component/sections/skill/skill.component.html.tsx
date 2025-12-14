const SkillsTemplate = (skills: { [key: string]: string[] }) => {
  // Icon mapping for categories
  const categoryIcons: { [key: string]: string } = {
    frontend: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
    styling: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
    tools: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z',
    concepts: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
  };

  return (
    <section className="skills" id="skills">
      <div className="skills__container">
        {/* Section Header */}
        <div className="skills__header">
          <h2 className="skills__title">Technical Skills</h2>
          <p className="skills__subtitle">
            Technologies and tools I work with
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills__grid">
          {Object.entries(skills).map(([category, skillList]) => (
            <div key={category} className="skills__category">
              {/* Category Header */}
              <div className="skills__category-header">
                <div className="skills__category-icon">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d={categoryIcons[category] || categoryIcons.concepts}
                    />
                  </svg>
                </div>
                <h3 className="skills__category-title">{category}</h3>
                <span className="skills__category-count">{skillList.length}</span>
              </div>

              {/* Skills List */}
              <div className="skills__list">
                {skillList.map((skill, index) => (
                  <div key={skill} className="skills__item" style={{ animationDelay: `${index * 0.05}s` }}>
                    <span className="skills__item-text">{skill}</span>
                    <div className="skills__item-bg"></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsTemplate;