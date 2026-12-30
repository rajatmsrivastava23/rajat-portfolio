import React from 'react';

const Header = () => {
    const headerStyle = {
        background: `linear-gradient(color-mix(in srgb, var(--color-darkBlue) 88%, transparent), color-mix(in srgb, var(--color-darkBg) 93%, transparent)), url(${process.env.PUBLIC_URL}/header-bg.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: '#ffffff',
        textAlign: 'center',
        padding: '24px 16px',
        boxShadow: '0 10px 25px color-mix(in srgb, var(--color-neonCyan) 25%, transparent)',
        borderBottom: '1px solid color-mix(in srgb, var(--color-neonCyan) 40%, transparent)',
        position: 'relative'
    };

    const containerStyle = {
        maxWidth: '900px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 10
    };

    const linkStyle = {
        color: 'var(--color-neonPurple)',
        textDecoration: 'none',
        fontWeight: 600
    };

    const linkHoverStyle = {
        color: 'var(--color-neonGreen)'
    };

    return (
        <header style={headerStyle}>
            <div style={containerStyle}>
                <div className="flex-col md:flex-row gap-4 md:gap-0" style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '180px' }}>
                    <div className="md:absolute md:left-0 md:top-1/2 md:-translate-y-1/2">
                        <img 
                            src={`${process.env.PUBLIC_URL}/Rajat_photo.jpeg`} 
                            alt="Rajat Mohan Srivastava" 
                            style={{ 
                                width: '150px', 
                                height: '150px', 
                                borderRadius: '50%', 
                                border: '4px solid var(--color-neonCyan)',
                                objectFit: 'cover',
                                objectPosition: 'top',
                                boxShadow: '0 8px 20px color-mix(in srgb, var(--color-neonCyan) 45%, transparent)'
                            }} 
                        />
                    </div>
                    <div style={{ textAlign: 'center', maxWidth: '600px' }}>
                        <h1 style={{ margin: 0, fontSize: '2rem' }}>Rajat Mohan Srivastava</h1>
                        <p style={{ margin: '8px 0 6px', fontSize: '0.9rem', color: '#e5e7eb' }}>
                            5 years at Ericsson in GenAI, Agentic AI, Machine Learning & Data
                        </p>
                        <h2 style={{ margin: '6px 0 10px', fontSize: '1.25rem' }}>
                            AI-Enabled Data Analyst | GenAI & Agentic AI Systems
                        </h2>
                        <p style={{ margin: '0 0 12px', fontSize: '0.95rem', color: '#e5e7eb' }}>
                            Building multi-agent GenAI systems that turn enterprise data into grounded, automated answers
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                            <a
                                href="#case-study"
                                style={linkStyle}
                                onMouseEnter={(e) => (e.currentTarget.style.color = linkHoverStyle.color)}
                                onMouseLeave={(e) => (e.currentTarget.style.color = linkStyle.color)}
                            >
                                Case Study
                            </a>
                            <span style={{ color: '#cbd5e1' }}>|</span>
                            <a
                                href="#projects"
                                style={linkStyle}
                                onMouseEnter={(e) => (e.currentTarget.style.color = linkHoverStyle.color)}
                                onMouseLeave={(e) => (e.currentTarget.style.color = linkStyle.color)}
                            >
                                View Projects
                            </a>
                            <span style={{ color: '#cbd5e1' }}>|</span>
                            <a
                                href={`${process.env.PUBLIC_URL}/resume.pdf`}
                                style={linkStyle}
                                download
                                onMouseEnter={(e) => (e.currentTarget.style.color = linkHoverStyle.color)}
                                onMouseLeave={(e) => (e.currentTarget.style.color = linkStyle.color)}
                            >
                                Download Resume
                            </a>
                            <span style={{ color: '#cbd5e1' }}>|</span>
                            <a
                                href="#contact"
                                style={linkStyle}
                                onMouseEnter={(e) => (e.currentTarget.style.color = linkHoverStyle.color)}
                                onMouseLeave={(e) => (e.currentTarget.style.color = linkStyle.color)}
                            >
                                Contact Me
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;