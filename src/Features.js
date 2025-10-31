

export const Features = () => {
  return (
    <section className="features">
        <h1>Everything you need, finally connected</h1>
        <p className="features-desc">Most EHRs stop at clinical notes. Tebra goes further, combining your EHR with billing, scheduling, and reputation tools that actually talk to each other. No more switching tabs, chasing down claims, or losing patients to bad reviews.</p>
        <div className="feature-grid">
            <div className="feature-icon"><i className="fa fa-stethoscope"></i></div>
            <p>Clinical workflows that save time, not add to it</p>
            <div className="feature-icon"><i class="fa fa-hospital-o"></i></div>
            <p>Built-in billing and claims to get paid faster</p>
            <div className="feature-icon"><i class="fa fa-user-md"></i></div>
            <p>Smart scheduling that keeps your calendar full</p>
            <div className="feature-icon"><i class="fa fa-ambulance"></i></div>
            <p>Reputation tools to attract and retain patients</p>

        </div>
    </section>
  )
}
 