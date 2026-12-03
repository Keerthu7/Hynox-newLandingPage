import './careers.css'

const roles = [
  { title: 'Graphic Design & Video Editing Intern', focus: 'Create posters, social media assets and high-quality video content.', fullTime: false, location: 'Hybrid', compensation: 'Performance-based' },
  { title: 'Business Development Executive (Internship)', focus: 'Identify business opportunities, generate B2B leads and gain hands-on experience in tech sales.', fullTime: false, location: 'Hybrid', compensation: 'Performance-based' },
  { title: 'Lead Generation Executive', focus: 'Identify and qualify prospects, build targeted B2B contact lists and initiate outbound communication.', fullTime: true, location: 'Hybrid', compensation: 'Competitive Salary + Performance Incentives' },
  { title: 'Content Creator', focus: 'Produce visual, video and written content for brand campaigns, social media and client marketing.', fullTime: true, location: 'Hybrid', compensation: 'Competitive Salary' },
  { title: 'Digital Marketing Executive', focus: 'Plan multi-channel digital campaigns and optimize paid advertising across Meta and Google.', fullTime: true, location: 'Hybrid', compensation: 'Competitive Salary + Performance Incentives' },
  { title: 'Business Development Executive (BDE)', focus: 'Build client relationships, identify B2B opportunities and drive revenue growth.', fullTime: true, location: 'Hybrid', compensation: 'Competitive Salary + Performance Incentives' },
  { title: 'Presenter (Male & Female)', focus: 'Present social media reels and product walkthroughs as the on-screen face and voice of Hynox and its brand partners.', fullTime: true, location: 'On-site / Hybrid', compensation: 'Competitive Salary' },
]

export default function Careers() {
  return <section className="careers" aria-labelledby="open-roles">
    <div className="careers-heading">
      <div><span className="eyebrow">FIND YOUR NEXT CHAPTER</span><h2 id="open-roles">Open opportunities<span className="wordmark-dot">.</span></h2></div>
    </div>
    <div className="careers-grid">{roles.map(role => <article className="career-card" key={role.title}>
      <span className="career-type">{role.fullTime ? 'Full-time' : 'Internship'}</span>
      <h3>{role.title}</h3>
      <p>{role.focus}</p>
      <dl>
        <div><dt>Location</dt><dd>{role.location}</dd></div>
        <div><dt>Duration</dt><dd>{role.fullTime ? 'Full-time' : '6 months'}</dd></div>
        <div><dt>{role.fullTime ? 'Salary' : 'Stipend'}</dt><dd>{role.compensation}</dd></div>
      </dl>
      <a className="career-apply" href={`mailto:thehynoxofficial@gmail.com?subject=${encodeURIComponent(`Application: ${role.title}`)}&body=${encodeURIComponent(`Hi HYNOX team,\n\nI'd like to apply for the ${role.title} role.\n\nName:\nPhone:\nPortfolio / LinkedIn:\n\nPlease find my resume attached.\n`)}`} aria-label={`Apply by email for ${role.title}`}>Apply by email</a>
    </article>)}</div>
    <div className="careers-note"><p>To apply, email your resume and any relevant work samples. Include the role title in your subject line.</p><a href="https://www.hynox.in/careers" target="_blank" rel="noreferrer">View latest openings on hynox.in</a></div>
  </section>
}
