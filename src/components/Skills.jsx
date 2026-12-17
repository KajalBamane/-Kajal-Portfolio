import { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import GlassCard from './GlassCard';
import IconMapper from './IconMapper';
import SectionHeader from './SectionHeader';
import './Skills.css';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredSkills =
    selectedCategory === 'all'
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Technical Toolkit"
          title="Skills & Analytical Stack"
          subtitle="Core tools, programming libraries, and AI technologies used to clean, query, model, and visualize data."
          align="center"
        />

        <div className="skills-filter-bar" role="tablist" aria-label="Filter skills by category">
          {PORTFOLIO_DATA.skillCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              className={`skills-filter-btn ${
                selectedCategory === category.id ? 'is-active' : ''
              }`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {filteredSkills.map((skill, index) => (
            <GlassCard key={skill.name} className="skill-card" delay={index % 3}>
              <div className="skill-card-icon">
                <IconMapper name={skill.icon} size={22} />
              </div>
              <div className="skill-card-body">
                <h3 className="skill-card-name">{skill.name}</h3>
                <span className="skill-card-tag">{skill.tag}</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
