// --- COMIC PORTFOLIO JAVASCRIPT LOGIC ---

// // Detailed content for the 9 topics
const topicContents = {
  'introduction': {
    title: 'Introduction to Professional Skills',
    banner: 'MISSION BRIEFING: THE POWER OF SOFT SKILLS',
    html: `
      <div class="intro-grid-2col">
        <div>
          <h3>1. Reflections on Professional Skills</h3>
          <p>Before attending this module, my focus was entirely on writing code and getting high marks in exams. I thought technical skills were the only currency that mattered. However, this session was a wake-up call. It made me realize that academic qualifications only get you through the door. To build a successful software engineering career, soft skills like communication, active listening, and teamwork are what keep you there.</p>
          <p>I learned that employers don't just hire a coding machine; they hire a team member. This session motivated me to look beyond syntax errors and think about how I express my ideas, manage my time, and adapt to different project dynamics.</p>
        </div>
        <div class="comic-img-panel">
          <img src="comic_it_professional.png" alt="IT Professional">
          <div class="comic-img-caption">LEARNER BRIEFING</div>
        </div>
      </div>

      <div class="comic-quote-box">
        <span class="comic-quote-badge">REFLECTIVE TAKEAWAY</span>
        "Writing clean code is only half the battle; the other half is communicating it and collaborating to bring it to life."
      </div>

      <div class="comic-callout">
        <div class="comic-callout-header">⚡ THE SUIT METAPHOR</div>
        <p style="font-size: 0.85rem; margin: 0;">Just like Tony Stark's armor needs a calibrated power core, a developer needs soft skills to power their technical expertise. Without communication, leadership, and adaptability, even the most advanced code repository is just a cold set of files.</p>
      </div>

      <h3>Essential Workplace Skills</h3>
      <p>I mapped out the key soft skills that I need to build to prepare myself for industry internships:</p>
      
      <div class="skills-employment-grid">
        <div class="skills-employment-card">
          <h4>Clear Communication</h4>
          <p>Expressing complex tech details in plain language so clients and non-technical stakeholders are aligned.</p>
        </div>
        <div class="skills-employment-card">
          <h4>Collaborative Teamwork</h4>
          <p>Building on others' ideas, managing merge conflicts constructively, and sharing code reviews respectfully.</p>
        </div>
        <div class="skills-employment-card">
          <h4>Adaptive Problem-Solving</h4>
          <p>Analyzing logical failures and showing resilience when project specifications change mid-way.</p>
        </div>
        <div class="skills-employment-card">
          <h4>Time Allocation</h4>
          <p>Estimating sprint tasks accurately and avoiding late pull requests through proper prioritization.</p>
        </div>
      </div>

      <h3>Johari Window Self-Assessment</h3>
      <p>During the interactive lecture, we used the Johari Window model to map our self-awareness. It was an eye-opener for my personal growth:</p>

      <div class="johari-grid">
        <div class="johari-panel johari-arena">
          <h4>ARENA <span class="johari-subtitle">Known to Self & Others</span></h4>
          <ul>
            <li>Strong organization</li>
            <li>Detailed planning</li>
            <li>Disciplined coding habits</li>
          </ul>
        </div>
        <div class="johari-panel johari-blind">
          <h4>BLIND SPOT <span class="johari-subtitle">Unknown to Self, Known to Others</span></h4>
          <ul>
            <li>Underestimating task difficulty</li>
            <li>Hesitation in public speaking</li>
            <li>Occasional micromanagement</li>
          </ul>
        </div>
        <div class="johari-panel johari-facade">
          <h4>FACADE <span class="johari-subtitle">Known to Self, Unknown to Others</span></h4>
          <ul>
            <li>Impostor syndrome</li>
            <li>Fear of project deadlines</li>
            <li>Anxiety during code presentations</li>
          </ul>
        </div>
        <div class="johari-panel johari-unknown">
          <h4>UNKNOWN <span class="johari-subtitle">Unknown to Self & Others</span></h4>
          <ul>
            <li>Leadership potential under stress</li>
            <li>Unrealized domain design talents</li>
          </ul>
        </div>
      </div>
      <p style="font-size: 0.85rem; font-style: italic; color: #a0aec0; text-align: center; margin-bottom: 25px;">Identifying my Blind Spots and Facade panels allowed me to focus on active listening and confidence-building exercises.</p>

      <div class="highlight-banner-block">
        <h4>LEARNING HIGHLIGHTS</h4>
        <p>This introduction redefined my goals as an IT student. Technical qualifications get you shortlisted, but soft skills get you hired. Understanding my own personality matrix through the Johari Window helped me see where to grow, transforming my approach to group work and team communications.</p>
      </div>
    `
  },
  'emotional-intelligence': {
    title: 'Emotional Intelligence (EQ)',
    banner: 'MISSION PARAMETER: UNDERSTANDING EMOTIONS',
    html: `
      <div class="comic-quote-box" style="margin-top: 0;">
        <span class="comic-quote-badge">ARISTOTLE</span>
        "Anyone can become angry—that is easy. But to be angry with the right person, to the right degree, at the right time, for the right purpose, and in the right way—that is not easy."
        <div style="font-size: 0.8rem; font-style: normal; font-weight: normal; margin-top: 5px; color: #a0aec0;">– Aristotle, The Nicomachean Ethics</div>
      </div>

      <div class="intro-grid-2col-leftimg" style="margin-top: 25px;">
        <div class="comic-img-panel">
          <img src="comic_eq_balance.png" alt="Emotional Balance">
          <div class="comic-img-caption">HEART & MIND</div>
        </div>
        <div>
          <h3>Developing Emotional Resilience</h3>
          <p>In software engineering projects, stress is a constant companion. This lecture on Emotional Intelligence (EQ) helped me understand that managing project pressure is not about suppressing feelings, but about regulating my responses.</p>
          <p><strong>Emotional Intelligence</strong> is the capacity to recognize, interpret, and manage our own emotional states while empathizing with the emotions of our team members. Developing EQ acts like installing a stable runtime system for your interpersonal interactions, keeping logic clear under fire.</p>
        </div>
      </div>

      <h3>Core Components of EQ</h3>
      <p>I broke down Daniel Goleman's EQ framework into actionable personal strategies:</p>

      <div class="skills-employment-grid">
        <div class="skills-employment-card" style="border-color: var(--accent-red);">
          <h4 style="color: var(--accent-red);">Self-Awareness</h4>
          <p>Recognizing when project fatigue is building up and taking a step back before making hasty decisions or writing messy code.</p>
        </div>
        <div class="skills-employment-card" style="border-color: var(--accent-orange);">
          <h4 style="color: var(--primary-orange);">Self-Regulation</h4>
          <p>Remaining calm and analytical when a database migration fails or requirements change at the eleventh hour.</p>
        </div>
        <div class="skills-employment-card" style="border-color: var(--accent-green);">
          <h4 style="color: var(--accent-green);">Intrinsic Motivation</h4>
          <p>Pushing through complex debugging cycles out of a genuine curiosity to learn, rather than just chasing grades.</p>
        </div>
        <div class="skills-employment-card" style="border-color: var(--accent-blue);">
          <h4 style="color: var(--accent-blue);">Social Empathy</h4>
          <p>Understanding a teammate's personal struggles instead of judging their sudden drop in sprint output.</p>
        </div>
      </div>

      <h3>IQ vs. EQ: The Developer Balance</h3>
      <div class="comparison-grid">
        <div class="comparison-card comparison-card-iq">
          <h4>IQ: Analytical Power</h4>
          <p style="font-size: 0.85rem; margin-bottom: 8px;"><strong>What it measures:</strong> Logical reasoning, syntax problem-solving, algorithm efficiency, and architecture complexity.</p>
          <p style="font-size: 0.85rem; margin: 0;"><strong>Significance:</strong> Helps you write efficient algorithms and structure database normalization. It's your computer engine.</p>
        </div>
        <div class="comparison-card comparison-card-eq">
          <h4>EQ: Collaborative Control</h4>
          <p style="font-size: 0.85rem; margin-bottom: 8px;"><strong>What it measures:</strong> Self-control, collaborative empathy, stress resilience, and positive conflict resolution.</p>
          <p style="font-size: 0.85rem; margin: 0;"><strong>Significance:</strong> Keeps the project team functional and collaborative when deadlines loom. It is the operating system.</p>
        </div>
      </div>

      <div class="comic-callout">
        <div class="comic-callout-header">💡 THE NEURAL CODE METAPHOR</div>
        <p style="font-size: 0.85rem; margin: 0;">Think of IQ as your hardware's processing speed, and EQ as the exception handler. If your code lacks try-catch blocks (EQ regulation), the entire application crashes at the first unexpected input (stress/dispute). EQ is our mental exception handling protocol.</p>
      </div>

      <h3>Interactive Lecture Archive</h3>
      <p>A capture of our interactive SLIIT City Uni session mapping emotional competencies:</p>
      <div class="skills-class-grid" style="grid-template-columns: 1fr; margin-top: 15px;">
        <div class="comic-img-panel" style="transform: rotate(0.5deg); margin: 0 auto; max-width: 500px;">
          <img src="eq_lecture.jpg" alt="Emotional Intelligence Lecture Hall" style="cursor: pointer; width: 100%; display: block;" onclick="window.open('eq_lecture.jpg')">
          <div class="comic-img-caption">LECTURE HALL: EMOTIONAL COMPETENCIES DISCUSSIONS</div>
        </div>
      </div>

      <div class="highlight-banner-block">
        <h4>LEARNING HIGHLIGHTS</h4>
        <p>This lecture taught me that high IQ gets you credentials, but EQ keeps your team functional. Learning to practice active empathy and self-regulation has helped me navigate collaborative assignments without friction, turning coding challenges into shared wins.</p>
      </div>
    `
  },
  'cv-writing': {
    title: 'CV Writing & Dossier',
    banner: 'MISSION OBJECTIVE: DEVELOPER PORTFOLIO',
    html: `
      <div class="comic-tabs">
        <button class="tab-btn active" onclick="switchTab(this, 'cv-theory')">LECTURE NOTES</button>
        <button class="tab-btn" onclick="switchTab(this, 'cv-dossier-panel')">MY RESUME DOSSIER</button>
      </div>

      <!-- TAB 1: LECTURE NOTES -->
      <div id="cv-theory" class="tab-content active">
        <div class="intro-grid-2col-leftimg">
          <div class="comic-img-panel">
            <img src="comic_cv_folder.png" alt="CV Dossier">
            <div class="comic-img-caption">CV FORMAT PROTOCOL</div>
          </div>
          <div>
            <h3>Framing Technical Value</h3>
            <p>I used to think a CV was just a dry list of courses and grades, which ended up looking like a photocopy of a curriculum guide. This lecture completely changed my approach, teaching me to present my skills in terms of tangible business value.</p>
            <p>A professional CV is a candidate's personal marketing dossier. It must grab attention in seconds by clearly organizing achievements, active project contributions, and technical frameworks.</p>
          </div>
        </div>

        <h3>Resume Dossier Structure</h3>
        <div class="skills-employment-grid">
          <div class="skills-employment-card">
            <h4>1. Direct Contact Details</h4>
            <p>Keep links professional: GitHub, LinkedIn, and email. Remove clutter and outdated profile elements.</p>
          </div>
          <div class="skills-employment-card">
            <h4>2. Focused Career Summary</h4>
            <p>A short profile articulating your tech stack, domain passion, and what value you offer to the engineering team.</p>
          </div>
          <div class="skills-employment-card">
            <h4>3. Verifiable Project Experience</h4>
            <p>Focus on impact: use active verbs (e.g. "designed", "deployed") and concrete outcomes rather than listing duties.</p>
          </div>
          <div class="skills-employment-card">
            <h4>4. Organized Stack Grid</h4>
            <p>Categorize tech skills logically (Languages, Databases, Tools) to make the CV clean and readable.</p>
          </div>
        </div>

        <div class="comic-callout" style="border-color: var(--accent-red);">
          <div class="comic-callout-header" style="color: var(--accent-red);">🚨 CRITICAL RESUME MISTAKES TO AVOID</div>
          <ul style="margin-top: 5px; font-size: 0.85rem;">
            <li><strong>Grammar Failures:</strong> Signals poor attention to detail. Proofread and run automated scans.</li>
            <li><strong>Vague Explanations:</strong> Saying "helped build website" is weak. Specify exact tools and frameworks.</li>
            <li><strong>Inconsistent Formatting:</strong> Misaligned tabs and mismatched fonts look untidy. Maintain strict grid alignment.</li>
            <li><strong>Overloading Pages:</strong> Keep it to a clean 1-2 page document focusing on quality over quantity.</li>
          </ul>
        </div>

        <div class="highlight-banner-block">
          <h4>LEARNING HIGHLIGHTS</h4>
          <p>Structuring my resume taught me to evaluate my projects like a recruiter. I learned to replace generic lists with active, outcome-driven descriptions, ensuring my portfolio website and CV present a polished, professional image to recruiters.</p>
        </div>
      </div>

      <!-- TAB 2: MY RESUME DOSSIER -->
      <div id="cv-dossier-panel" class="tab-content">
        <div class="cv-dossier">
          
          <div class="cv-header-panel">
            <div class="cv-name-title">
              <h2>JEYRAMAN SUJITHRATHAN</h2>
              <p>SOFTWARE ENGINEERING UNDERGRADUATE</p>
            </div>
            <div class="cv-contact-bubble">
              <strong>Location:</strong> Batticaloa, Srilanka<br>
              <strong>Email:</strong> <a href="mailto:sujithsuriya@gmail.com">sujithsuriya@gmail.com</a><br>
              <strong>Phone:</strong> +94767355695<br>
              <strong>LinkedIn:</strong> J Sujithrathan
            </div>
          </div>

          <span class="cv-section-title-badge">PROFILE</span>
          <p style="font-size: 0.9rem; line-height: 1.6; margin-bottom: 25px; color: var(--text-dark);">
            Motivated Software Engineering undergraduate with knowledge of programming, web development, and database technologies. Skilled in developing web and desktop applications using modern technologies. Seeking a Software Engineering internship opportunity to apply technical skills, gain industry experience, and contribute to innovative software solutions.
          </p>

          <span class="cv-section-title-badge cv-section-title-badge-green">EDUCATION</span>
          <div class="cv-timeline-item">
            <div class="cv-timeline-header">
              <h4>BSc (Hons) in Computer Science & Software Engineering (R)</h4>
              <span class="cv-timeline-date">2024 – Present</span>
            </div>
            <p class="cv-institution"><strong>Institution:</strong> SLIIT CITY UNI</p>
          </div>

          <span class="cv-section-title-badge cv-section-title-badge-purple">TECHNICAL SKILLS</span>
          <div class="cv-skills-grid">
            <div class="cv-skill-card">
              <h4>Programming Languages</h4>
              <p>C, C++, Java, Python</p>
            </div>
            <div class="cv-skill-card">
              <h4>Web Technologies</h4>
              <p>HTML, CSS, JavaScript, PHP</p>
            </div>
            <div class="cv-skill-card">
              <h4>Databases</h4>
              <p>MySQL, MongoDB</p>
            </div>
            <div class="cv-skill-card">
              <h4>Tools</h4>
              <p>Git, GitHub, Visual Studio Code</p>
            </div>
          </div>

          <span class="cv-section-title-badge">PROJECTS</span>
          
          <div class="cv-timeline-item">
            <div class="cv-timeline-header">
              <h4>Web-Based Hardware Shop Management System</h4>
              <span class="cv-timeline-date">Group Project</span>
            </div>
            <p class="cv-project-tech"><strong>Technologies:</strong> Java, MySQL, HTML, CSS, JavaScript, PHP</p>
            <ul>
              <li>Contributed to the development of a centralized web-based hardware shop management system.</li>
              <li>Helped digitize inventory and business management processes.</li>
              <li>Collaborated on frontend design, database management, and system implementation.</li>
            </ul>
          </div>

          <div class="cv-timeline-item">
            <div class="cv-timeline-header">
              <h4>Netflix Clone – Streaming UI</h4>
              <span class="cv-timeline-date">Personal Project</span>
            </div>
            <p class="cv-project-tech"><strong>Technologies:</strong> HTML, CSS, JavaScript, PHP</p>
            <ul>
              <li>Developed a responsive Netflix-inspired user interface.</li>
              <li>Replicated modern streaming platform layouts and navigation features.</li>
              <li>Improved frontend development and responsive web design skills.</li>
            </ul>
          </div>

          <div class="cv-timeline-item">
            <div class="cv-timeline-header">
              <h4>E-Commerce Website</h4>
              <span class="cv-timeline-date">Personal Project</span>
            </div>
            <p class="cv-project-tech"><strong>Technologies:</strong> HTML, CSS, JavaScript</p>
            <ul>
              <li>Developed a responsive e-commerce website with user-friendly design.</li>
              <li>Implemented product display and navigation functionalities.</li>
              <li>Optimized the website for desktop and mobile devices.</li>
            </ul>
          </div>

          <span class="cv-section-title-badge cv-section-title-badge-pink">SOFT SKILLS</span>
          <ul style="margin-left: 20px; margin-bottom: 25px; color: var(--text-dark);">
            <li style="font-size: 0.85rem; margin-bottom: 6px;">Leadership</li>
            <li style="font-size: 0.85rem; margin-bottom: 6px;">Teamwork</li>
            <li style="font-size: 0.85rem; margin-bottom: 6px;">Time Management</li>
            <li style="font-size: 0.85rem; margin-bottom: 6px;">Problem Solving</li>
          </ul>

          <span class="cv-section-title-badge cv-section-title-badge-green">LANGUAGES</span>
          <ul style="margin-left: 20px; margin-bottom: 25px; color: var(--text-dark);">
            <li style="font-size: 0.85rem; margin-bottom: 6px;"><strong>Tamil</strong> — Native</li>
            <li style="font-size: 0.85rem; margin-bottom: 6px;"><strong>English</strong> — Proficient</li>
            <li style="font-size: 0.85rem; margin-bottom: 6px;"><strong>Sinhala</strong> — Basic</li>
          </ul>

          <span class="cv-section-title-badge cv-section-title-badge-purple" style="margin-top: 30px;">ORIGINAL DOCUMENT SCAN</span>
          <p style="font-size: 0.85rem; margin-bottom: 15px; color: #a0aec0;">Original scan of my CV documentation (click to expand):</p>
          <div style="max-width: 600px; margin: 15px 0;">
            <div class="comic-img-panel" style="transform: rotate(-0.5deg); margin: 0;">
              <img src="cv_image.png" alt="CV Scan" style="cursor: pointer; width: 100%; display: block;" onclick="window.open('cv_image.png')">
              <div class="comic-img-caption">CV SCAN DOCUMENT</div>
            </div>
          </div>
        </div>
      </div>
    `
  },
  'code-of-ethics': {
    title: 'Code of Ethics',
    banner: 'MISSION PARAMETER: RESPONSIBILITY & INTEGRITY',
    html: `
      <!-- 1. Hero Section with Full-Width Shield Banner -->
      <div style="position: relative; border-radius: 12px; overflow: hidden; margin-bottom: 28px; border: 1px solid rgba(0, 240, 255, 0.15);">
        <div style="display: flex; align-items: center; gap: 28px; padding: 28px; background: linear-gradient(135deg, rgba(0, 240, 255, 0.06) 0%, rgba(189, 0, 255, 0.06) 50%, rgba(255, 0, 127, 0.06) 100%);">
          <div style="flex-shrink: 0; width: 160px;">
            <img src="comic_ethics_shield.png" alt="Ethics Shield" style="width: 100%; height: auto; border-radius: 10px; filter: drop-shadow(0 4px 20px rgba(0, 240, 255, 0.25));">
          </div>
          <div style="flex: 1;">
            <div style="font-family: var(--font-header); font-size: 0.7rem; letter-spacing: 2.5px; color: var(--accent-green); margin-bottom: 8px; text-transform: uppercase;">// ETHICS CORE PROTOCOL</div>
            <h3 style="margin: 0 0 12px 0; font-size: 1.5rem; border: none; padding: 0;">Ethics in Modern Computing</h3>
            <p style="margin: 0 0 10px 0; opacity: 0.9; line-height: 1.7;">Writing code is not a neutral act. The systems we build hold power over user privacy, finance, healthcare, and security. This session on ethical standards made me realize that technical ability is dangerous without a strong moral compass.</p>
            <p style="margin: 0; opacity: 0.85; line-height: 1.7;">Computing ethics are the rules guiding developers to ensure their systems are safe, inclusive, and legally compliant. Taking accountability for what you deploy is a core pillar of software professionalism.</p>
          </div>
        </div>
      </div>

      <!-- 2. Stakeholder Duties - Premium 4-Card Grid -->
      <div style="margin-bottom: 28px;">
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 16px;">
          <div style="width: 4px; height: 24px; background: linear-gradient(180deg, var(--accent-blue), var(--accent-purple)); border-radius: 2px;"></div>
          <h3 style="margin: 0; border: none; padding: 0; font-size: 1.3rem;">Stakeholder Responsibilities</h3>
        </div>
        <p style="margin-bottom: 18px; opacity: 0.8;">A software developer's ethical duties span four key areas:</p>
        
        <div class="values-grid" style="margin: 0;">
          <div class="values-card" style="border-color: var(--accent-blue); border-left-width: 4px; position: relative;">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
              <span style="font-size: 1.4rem;">🤝</span>
              <div>
                <span style="font-family: var(--font-header); font-size: 0.6rem; color: var(--accent-blue); display: block; letter-spacing: 1.5px;">[01] SYS.CLIENT</span>
                <h4 style="color: var(--accent-blue); margin: 2px 0 0 0; border: none; padding: 0;">Duty to Clients</h4>
              </div>
            </div>
            <p style="font-size: 0.82rem; margin: 0; line-height: 1.6; color: var(--text-dark);">Maintaining data confidentiality, being transparent about limitations, and writing code that is maintainable and secure.</p>
          </div>

          <div class="values-card" style="border-color: var(--accent-red); border-left-width: 4px; position: relative;">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
              <span style="font-size: 1.4rem;">🏢</span>
              <div>
                <span style="font-family: var(--font-header); font-size: 0.6rem; color: var(--accent-red); display: block; letter-spacing: 1.5px;">[02] SYS.EMPLOYER</span>
                <h4 style="color: var(--accent-red); margin: 2px 0 0 0; border: none; padding: 0;">Duty to Employers</h4>
              </div>
            </div>
            <p style="font-size: 0.82rem; margin: 0; line-height: 1.6; color: var(--text-dark);">Protecting intellectual assets, respecting proprietary designs, and reporting roadblocks honestly instead of patching bugs in secret.</p>
          </div>

          <div class="values-card" style="border-color: var(--accent-green); border-left-width: 4px; position: relative;">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
              <span style="font-size: 1.4rem;">👥</span>
              <div>
                <span style="font-family: var(--font-header); font-size: 0.6rem; color: var(--accent-green); display: block; letter-spacing: 1.5px;">[03] SYS.COLLEAGUE</span>
                <h4 style="color: var(--accent-green); margin: 2px 0 0 0; border: none; padding: 0;">Duty to Colleagues</h4>
              </div>
            </div>
            <p style="font-size: 0.82rem; margin: 0; line-height: 1.6; color: var(--text-dark);">Fostering an inclusive code review atmosphere, sharing engineering discoveries, and respecting diverse backgrounds.</p>
          </div>

          <div class="values-card" style="border-color: var(--accent-purple); border-left-width: 4px; position: relative;">
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
              <span style="font-size: 1.4rem;">🌍</span>
              <div>
                <span style="font-family: var(--font-header); font-size: 0.6rem; color: var(--accent-purple); display: block; letter-spacing: 1.5px;">[04] SYS.SOCIETY</span>
                <h4 style="color: var(--accent-purple); margin: 2px 0 0 0; border: none; padding: 0;">Duty to Society</h4>
              </div>
            </div>
            <p style="font-size: 0.82rem; margin: 0; line-height: 1.6; color: var(--text-dark);">Upholding public safety, respecting user privacy, complying with data policies, and avoiding bias in automated processes.</p>
          </div>
        </div>
      </div>

      <!-- 3. Lecture Slides Gallery -->
      <div style="margin-bottom: 28px;">
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 16px;">
          <div style="width: 4px; height: 24px; background: linear-gradient(180deg, var(--accent-red), var(--primary-color)); border-radius: 2px;"></div>
          <h3 style="margin: 0; border: none; padding: 0; font-size: 1.3rem;">Lecture Materials</h3>
        </div>
        <p style="margin-bottom: 18px; opacity: 0.8;">Archived slides from our SLIIT City Uni session on computing ethics and professional standards:</p>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px;">
          <div style="border-radius: 10px; overflow: hidden; border: 1px solid rgba(0, 240, 255, 0.15); transition: transform 0.3s ease, box-shadow 0.3s ease; cursor: pointer;" onmouseenter="this.style.transform='translateY(-3px)';this.style.boxShadow='0 8px 25px rgba(0,0,0,0.3)'" onmouseleave="this.style.transform='none';this.style.boxShadow='none'" onclick="window.open('ethics_title_slide.png')">
            <img src="ethics_title_slide.png" alt="Codes of Ethics Title Slide" style="width: 100%; display: block;">
            <div style="padding: 8px 12px; font-family: var(--font-header); font-size: 0.65rem; letter-spacing: 1.5px; color: var(--primary-color); opacity: 0.7; background: rgba(0,0,0,0.3);">SLIDE 01 — TITLE CARD</div>
          </div>
          <div style="border-radius: 10px; overflow: hidden; border: 1px solid rgba(0, 240, 255, 0.15); transition: transform 0.3s ease, box-shadow 0.3s ease; cursor: pointer;" onmouseenter="this.style.transform='translateY(-3px)';this.style.boxShadow='0 8px 25px rgba(0,0,0,0.3)'" onmouseleave="this.style.transform='none';this.style.boxShadow='none'" onclick="window.open('ethics_slide.png')">
            <img src="ethics_slide.png" alt="What is Ethics slide" style="width: 100%; display: block;">
            <div style="padding: 8px 12px; font-family: var(--font-header); font-size: 0.65rem; letter-spacing: 1.5px; color: var(--primary-color); opacity: 0.7; background: rgba(0,0,0,0.3);">SLIDE 02 — DEFINITIONS</div>
          </div>
        </div>
      </div>

      <!-- 4. ACM/IEEE Standards - Premium Callout -->
      <div class="comic-callout" style="margin: 0 0 28px 0; border-radius: 10px;">
        <div class="comic-callout-header" style="display: flex; align-items: center; gap: 8px;">
          <span>🛡️</span>
          <span>ACM / IEEE ETHICAL ALIGNMENT</span>
        </div>
        <p style="font-size: 0.85rem; margin: 0; line-height: 1.7;">Major organisations like the <strong>ACM</strong> and <strong>IEEE</strong> define code guidelines: build safe software, respect intellectual assets, and report system flaws. Disregarding ethics to speed up deployment is a recipe for system failures and data breaches.</p>
      </div>

      <!-- 5. Learning Takeaway -->
      <div class="highlight-banner-block" style="margin: 0; border-radius: 10px;">
        <h4 style="display: flex; align-items: center; gap: 8px;">
          <span>📋</span>
          <span>DEBRIEFING: LEARNING HIGHLIGHTS</span>
        </h4>
        <p style="color: inherit; line-height: 1.7;">This lecture showed me that software engineering is not just about logic, but about responsibility. Understanding CSSL and IEEE guidelines has given me a framework to handle difficult calls, such as handling private data, keeping public safety ahead of quick shortcuts.</p>
      </div>
    `
  },
  'telephone-etiquette': {
    title: 'Telephone Etiquette',
    banner: 'COMMUNICATION PROTOCOL ACTIVE',
    html: `
      <div class="intro-grid-2col-leftimg" style="margin-top: 0;">
        <div class="comic-img-panel">
          <img src="comic_telephone.png" alt="Telephone Etiquette">
          <div class="comic-img-caption">CALL CONNECTED</div>
        </div>
        <div>
          <h3>Professional Voice Communication</h3>
          <p>In our text-focused lives, picking up the phone to talk to a supervisor or customer can feel intimidating. This lecture helped demystify voice communication, demonstrating that it requires specific preparation.</p>
          <p>Without facial expressions, phone calls rely entirely on voice tone, clarity, and active listening. Correct call etiquette is essential for representing your team professionally.</p>
        </div>
      </div>

      <h3>Core Calling Rules</h3>
      <div class="skills-employment-grid">
        <div class="skills-employment-card" style="border-color: var(--accent-red);">
          <h4 style="color: var(--accent-red);">Answer Swiftly</h4>
          <p>Aim to pick up within 3 rings to show attentiveness and professional readiness.</p>
        </div>
        <div class="skills-employment-card" style="border-color: var(--accent-blue);">
          <h4 style="color: var(--accent-blue);">Clear Identification</h4>
          <p>Always state your name and department immediately to establish context.</p>
        </div>
        <div class="skills-employment-card" style="border-color: var(--accent-green);">
          <h4 style="color: var(--accent-green);">Active Listening</h4>
          <p>Focus completely on the speaker, avoid interrupting, and take notes.</p>
        </div>
        <div class="skills-employment-card" style="border-color: var(--accent-purple);">
          <h4 style="color: var(--accent-purple);">Summarize & Close</h4>
          <p>Conclude by repeating action items and dates to confirm you are aligned.</p>
        </div>
      </div>

      <div class="comic-callout">
        <div class="comic-callout-header">📞 PROFESSIONAL PROTOCOL</div>
        <p style="font-size: 0.85rem; margin: 0;">A professional call opener is direct and clear: <em>"Good morning, this is Sujithrathan from the Spider Division. How may I assist you today?"</em> This builds trust and shows organization from the first second.</p>
      </div>

      <h3>Voice Quality Parameters</h3>
      <div class="values-grid">
        <div class="values-card">
          <h4>Welcoming Tone</h4>
          <p style="font-size: 0.8rem; margin: 0;">Smiling while you speak actually shifts your voice chemistry, making it sound more approachable.</p>
        </div>
        <div class="values-card">
          <h4>Confident Pace</h4>
          <p style="font-size: 0.8rem; margin: 0;">Speak clearly and avoid filler words (like "um", "uh") by pausing briefly when organizing thoughts.</p>
        </div>
        <div class="values-card">
          <h4>Client Focus</h4>
          <p style="font-size: 0.8rem; margin: 0;">Give the caller your full attention. Do not browse or check code files while on active calls.</p>
        </div>
        <div class="values-card">
          <h4>Noise Minimization</h4>
          <p style="font-size: 0.8rem; margin: 0;">Choose quiet workspaces to hold calls, avoiding background clutter and echoes.</p>
        </div>
      </div>

      <div class="highlight-banner-block">
        <h4>LEARNING HIGHLIGHTS</h4>
        <p>This lecture helped me bridge the gap between text communication and professional phone interactions. Learning to introduce myself, listen actively, and verify action plans has made me much more confident in handling client and manager calls.</p>
      </div>
    `
  },
  'food-festival': {
    title: 'Food Festival: CodeRED Café',
    banner: 'TEAMWORK & EVENT COORDINATION',
    html: `
      <div class="highlight-banner-block" style="margin-top: 0; transform: rotate(0.5deg);">
        <h4>EXECUTIVE SUMMARY</h4>
        <p>As part of our soft skills training, our cohort organized and managed a live food stall named <strong>"CodeRED Café"</strong> at the SLIIT City Uni Food Festival 2026. This was the ultimate test of our teamwork, forcing us to apply communication, supply chain tracking, budgeting, and conflict resolution in a live workspace.</p>
        <p style="margin-top: 10px;">Our stall offered fresh items: Bun Butter Jam, our Special Dessert, Sarbath, and Black Currant Mojitos. By distributing roles dynamically and handling transactions, we generated total sales of <strong>LKR 20,950</strong>.</p>
      </div>

      <h3>Project Team Members</h3>
      <p>Our collaborative team consisted of 12 members. We organized ourselves based on individual strengths:</p>
      <div class="comic-callout" style="background-color: rgba(255, 255, 255, 0.02); border-color: var(--accent-blue);">
        <div class="comic-callout-header" style="color: var(--accent-blue);">TEAM ROSTER: CODERED CAFÉ</div>
        <ul style="display: grid; grid-template-columns: repeat(2, 1fr); grid-gap: 5px 15px; font-size: 0.85rem; margin-top: 5px;">
          <li><strong>S. Thirniethan</strong> (Leader) – SA23099104</li>
          <li><strong>A. Shiam Sundar</strong> – SA23092310</li>
          <li><strong>R. Suwarnika</strong> – SA23083714</li>
          <li><strong>S. Sheshan</strong> – SA23083882</li>
          <li><strong>S. Sanoj Kanth</strong> – SA24610590</li>
          <li><strong>I. Thanusanth</strong> – SA24610031</li>
          <li><strong>J. Sujithrathan</strong> – SA24610391</li>
          <li><strong>F.M. Insaf</strong> – SA23129412</li>
          <li><strong>K. Aarujan</strong> – SA22530608</li>
          <li><strong>A. Aiyas</strong> – IT21720642</li>
          <li><strong>T. Erahan</strong> – SA24610130</li>
          <li><strong>M. Palanujan</strong> – SA24100798</li>
        </ul>
      </div>

      <h3>Stall Operations & Team Photos</h3>
      <p>Photographs capturing our prep work, team members, and the CodeRED Cafe stall (click to expand):</p>
      
      <div class="skills-class-grid" style="grid-template-columns: repeat(3, 1fr); margin-top: 15px;">
        <div class="comic-img-panel" style="transform: rotate(-1.5deg); margin: 0;">
          <img src="food_fest1.png" alt="Beverage Preparation" style="cursor: pointer; width: 100%; display: block;" onclick="window.open('food_fest1.png')">
          <div class="comic-img-caption">MOJITO PREPARATIONS</div>
        </div>
        <div class="comic-img-panel" style="transform: rotate(1deg); margin: 0;">
          <img src="food_fest2.jpg" alt="CodeRED Team Photo 1" style="cursor: pointer; width: 100%; display: block;" onclick="window.open('food_fest2.jpg')">
          <div class="comic-img-caption">THE CODERED CAFÉ COLLABORATION</div>
        </div>
        <div class="comic-img-panel" style="transform: rotate(-1deg); margin: 0;">
          <img src="food_fest3.jpg" alt="CodeRED Team Photo 2" style="cursor: pointer; width: 100%; display: block;" onclick="window.open('food_fest3.jpg')">
          <div class="comic-img-caption">SOLD OUT SUCCESS</div>
        </div>
      </div>

      <h3>Operations & Supply Chain Challenges</h3>
      <p>Running a live stall presented real challenges, providing the team with direct lessons in troubleshooting under pressure:</p>

      <div class="comparison-grid">
        <div class="comparison-card" style="border-color: var(--accent-red);">
          <h4 style="background-color: var(--accent-red); color: #000;">Live Challenges</h4>
          <ul style="font-size: 0.8rem; margin-left: 15px;">
            <li><strong>Ice Stock Deficit:</strong> Affected Mojito preparation rate during peak hours.</li>
            <li><strong>Demand Surge:</strong> Best-sellers sold out faster than anticipated.</li>
            <li><strong>Setup Delays:</strong> Stall decor required more initial preparation time than expected.</li>
            <li><strong>Cashier Bottlenecks:</strong> Balancing fast orders, cash, and bookkeeping simultaneously.</li>
          </ul>
        </div>
        <div class="comparison-card" style="border-color: var(--accent-green);">
          <h4 style="background-color: var(--accent-green); color: #000;">Solutions & Key Takeaways</h4>
          <ul style="font-size: 0.8rem; margin-left: 15px;">
            <li><strong>Contingency Prep:</strong> Increase inventory stock levels of key items based on early patterns.</li>
            <li><strong>Resource Allocation:</strong> Distributing specific roles (mixers, servers, cashier) improved speed.</li>
            <li><strong>Flexibility:</strong> Adapting tasks dynamically helped resolve ice storage delays without team friction.</li>
          </ul>
        </div>
      </div>

      <div class="highlight-banner-block">
        <h4>LEARNING HIGHLIGHTS</h4>
        <p>The Food Festival was our most valuable practical test. I got to experience how vital clear communication and role distribution are under stress. Solving inventory issues dynamically showed me how a shared vision keeps a team aligned and successful.</p>
      </div>
    `
  },
  'negotiation-skills': {
    title: 'Negotiation Skills',
    banner: 'STRATEGY: THE WIN-WIN FORMULA',
    html: `
      <div class="intro-grid-2col-leftimg" style="margin-top: 0;">
        <div class="comic-img-panel">
          <img src="comic_negotiation.png" alt="Negotiation Handshake">
          <div class="comic-img-caption">WIN-WIN AGREEMENT</div>
        </div>
        <div>
          <h3>Negotiation in Group Work</h3>
          <p>I used to think negotiation was just about arguing or compromising where someone has to lose. This lecture taught me that effective negotiation focuses on finding a collaborative, win-win resolution.</p>
          <p>Whether allocating tasks in project sprints, agreeing on technology stacks, or discussing feature deadlines, negotiation skills allow you to resolve disputes while keeping developer relationships positive.</p>
        </div>
      </div>

      <h3>What is Negotiation?</h3>
      <p>Negotiation is a structured discussion aimed at reaching a mutual agreement. It relies on active listening, empathy, and creative problem-solving:</p>
      
      <div class="skills-employment-grid">
        <div class="skills-employment-card" style="border-color: var(--accent-red);">
          <h4 style="color: var(--accent-red);">Active Listening</h4>
          <p>Paying close attention to the other party's constraints instead of just planning your next response.</p>
        </div>
        <div class="skills-employment-card" style="border-color: var(--accent-blue);">
          <h4 style="color: var(--accent-blue);">Discovering Core Needs</h4>
          <p>Understanding what the other party actually wants and why, unlocking creative compromise paths.</p>
        </div>
        <div class="skills-employment-card" style="border-color: var(--accent-green);">
          <h4 style="color: var(--accent-green);">BATNA Preparation</h4>
          <p>Identifying your Best Alternative to a Negotiated Agreement, giving you clarity and confidence.</p>
        </div>
        <div class="skills-employment-card" style="border-color: var(--accent-purple);">
          <h4 style="color: var(--accent-purple);">Creative Problem-Solving</h4>
          <p>Thinking outside the box to find options that satisfy both sides rather than starting conflicts.</p>
        </div>
      </div>

      <h3>Argument vs. Negotiation</h3>
      <p>Learning the boundary between an argument and a negotiation is key to keeping a team aligned:</p>

      <table class="comic-table" style="width: 100%; border-collapse: collapse; margin: 20px 0;">
        <thead>
          <tr style="background-color: var(--primary-color); border-bottom: var(--border-thick);">
            <th style="padding: 10px; border-right: var(--border-thick); font-family: var(--font-header); font-size: 1rem; text-align: left; color: #000;">Argument</th>
            <th style="padding: 10px; font-family: var(--font-header); font-size: 1rem; text-align: left; color: #000;">Negotiation</th>
          </tr>
        </thead>
        <tbody>
          <tr style="border-bottom: var(--border-thin);">
            <td style="padding: 10px; border-right: var(--border-thick); font-size: 0.85rem; font-weight: 600; background-color: rgba(255,0,127,0.05);">Goal: Win the discussion and dominate</td>
            <td style="padding: 10px; font-size: 0.85rem; font-weight: 600; background-color: rgba(57,255,20,0.05);">Goal: Find a mutual agreement</td>
          </tr>
          <tr style="border-bottom: var(--border-thin);">
            <td style="padding: 10px; border-right: var(--border-thick); font-size: 0.85rem; background-color: rgba(255,0,127,0.05);">Driven by personal emotions and opinions</td>
            <td style="padding: 10px; font-size: 0.85rem; background-color: rgba(57,255,20,0.05);">Guided by clear logic and objective value</td>
          </tr>
          <tr style="border-bottom: var(--border-thin);">
            <td style="padding: 10px; border-right: var(--border-thick); font-size: 0.85rem; background-color: rgba(255,0,127,0.05);">Often damages trust and relationships</td>
            <td style="padding: 10px; font-size: 0.85rem; background-color: rgba(57,255,20,0.05);">Builds trust and collaborative ties</td>
          </tr>
        </tbody>
      </table>

      <div class="comic-callout">
        <div class="comic-callout-header">🛡️ THE HULKBUSTER PROTOCOL (BATNA)</div>
        <p style="font-size: 0.85rem; margin: 0;">Think of your BATNA as a backup code container. You go into a negotiation seeking collaboration, but you keep a tested backup plan ready in case the discussions break down. Having a clear alternative gives you confidence.</p>
      </div>

      <div class="highlight-banner-block">
        <h4>LEARNING HIGHLIGHTS</h4>
        <p>This session taught me that negotiation is not about defeating the other person. Instead, it is about understanding their needs, preparing your BATNA, and proposing creative options. This win-win mindset has made my group discussions much more productive.</p>
      </div>
    `
  },
  'grooming-etiquette': {
    title: 'Grooming & Etiquette',
    banner: 'PROJECTING CONFIDENCE',
    html: `
      <div class="comic-tabs">
        <button class="tab-btn active" onclick="switchTab(this, 'grooming-overview')">PRESENTATION RULES</button>
        <button class="tab-btn" onclick="switchTab(this, 'grooming-slides')">INTERACTIVE SLIDE DECK</button>
      </div>

      <!-- TAB 1: PRESENTATION & MEHRABIAN'S INFOGRAPHIC -->
      <div id="grooming-overview" class="tab-content active">
        <div class="intro-grid-2col-leftimg" style="margin-top: 15px;">
          <div class="comic-img-panel">
            <img src="comic_grooming.png" alt="Grooming & Etiquette">
            <div class="comic-img-caption">SUIT PRESENTATION</div>
          </div>
          <div>
            <h3>Professional Grooming & Etiquette</h3>
            <p>Professional presentation is not about vanity; it's about showing respect for yourself and the people you work with. This session highlighted how non-verbal cues and body language shape first impressions.</p>
            <p><strong>Professional Etiquette</strong> defines the standards of conduct in workplace environments. It covers showing respect, greeting politely, keeping eye contact, and presenting a neat appearance during meetings and interviews.</p>
          </div>
        </div>

        <h3>Mehrabian's Communication Model</h3>
        <p>First impressions are highly visual. Albert Mehrabian's research shows that communication is split into three core elements during initial meetings:</p>
        
        <div class="skills-employment-grid">
          <div class="skills-employment-card" style="border-color: var(--accent-red);">
            <h4 style="color: var(--accent-red);">55% Visual (Body Language)</h4>
            <p>Facial expressions, posture, eye contact, grooming, and clothing style shape the majority of the receiver's evaluation.</p>
          </div>
          <div class="skills-employment-card" style="border-color: var(--accent-blue);">
            <h4 style="color: var(--accent-blue);">38% Vocal (Tone of Voice)</h4>
            <p>Tone, pace, volume, and modulation carry the voice's emotional weight and signal professional confidence.</p>
          </div>
          <div class="skills-employment-card" style="border-color: var(--accent-green);">
            <h4 style="color: var(--accent-green);">7% Verbal (Actual Words)</h4>
            <p>The actual vocabulary and technical statements made. Highly precise statements only land well if visual/vocal cues align.</p>
          </div>
        </div>

        <h3>Impact of First Impressions</h3>
        <div class="comparison-grid">
          <div class="comparison-card" style="border-color: var(--accent-blue);">
            <h4 style="background-color: var(--accent-blue); color: #000;">Non-Verbal Impact</h4>
            <p style="font-size: 0.85rem; margin: 0;">Maintaining solid posture, offering a confident greeting, and smiling makes you appear organized, confident, and professional. It shifts how others receive your technical arguments.</p>
          </div>
          <div class="comparison-card" style="border-color: var(--accent-pink);">
            <h4 style="background-color: var(--accent-pink); color: #000;">Key Workplace Contexts</h4>
            <ul style="font-size: 0.8rem; margin-left: 15px;">
              <li>Job & Internship Interviews</li>
              <li>Technical System Showcases</li>
              <li>Client Project Deliveries</li>
              <li>Developer Networking Meetups</li>
            </ul>
          </div>
        </div>

        <div class="highlight-banner-block">
          <h4>LEARNING HIGHLIGHTS</h4>
          <p>This session taught me that grooming and etiquette are core professional requirements. Paying attention to body language, active listening, and simple hygiene builds self-confidence, ensuring you represent your engineering team with composure.</p>
        </div>
      </div>

      <!-- TAB 2: INTERACTIVE SLIDES -->
      <div id="grooming-slides" class="tab-content">
        <div class="slides-showcase-container" style="margin-top: 20px;">
          <h3>Interactive Lecture Archive</h3>
          <p style="font-size: 0.9rem; margin-bottom: 15px; color: #a0aec0;">Click a slide thumbnail to load it into the main holographic display panel:</p>
          
          <!-- Main Display Frame -->
          <div class="main-slide-display" style="border: var(--border-thick); background-color: #000; border-radius: 8px; overflow: hidden; position: relative; max-width: 600px; margin: 0 auto 20px auto; box-shadow: var(--shadow-hard);">
            <img id="activeSlideImg" src="first_impression.png" alt="Active Lecture Slide" style="width: 100%; display: block; filter: contrast(1.02) saturate(1.02); transition: opacity 0.2s ease;">
            <div class="slide-hud-overlay" style="position: absolute; bottom: 0; left: 0; right: 0; background: rgba(0,0,0,0.7); color: var(--primary-color); padding: 8px 15px; font-family: var(--font-header); font-size: 0.8rem; letter-spacing: 1px; display: flex; justify-content: space-between; border-top: var(--border-thin);">
              <span id="activeSlideTitle">MEHRABIAN'S 7-38-55 RULE</span>
              <span>SLIDE 1 OF 3</span>
            </div>
            <div class="hud-scanner-line" style="animation-duration: 4s;"></div>
          </div>

          <!-- Thumbnails Row -->
          <div class="slides-thumbnails-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; max-width: 600px; margin: 0 auto 10px auto;">
            <div class="thumbnail-card active" onclick="loadSlide(this, 'first_impression.png', 'MEHRABIAN\\\'S 7-38-55 RULE', 'SLIDE 1 OF 3')" style="border: 2px solid var(--primary-color); border-radius: 6px; overflow: hidden; cursor: pointer; transition: all 0.2s ease; box-shadow: 0 0 5px rgba(0,240,255,0.2);">
              <img src="first_impression.png" alt="Slide 1" style="width: 100%; display: block;">
            </div>
            <div class="thumbnail-card" onclick="loadSlide(this, 'facial_expressions.png', 'FACIAL EXPRESSIONS WORK', 'SLIDE 2 OF 3')" style="border: 2px solid rgba(255,255,255,0.1); border-radius: 6px; overflow: hidden; cursor: pointer; transition: all 0.2s ease;">
              <img src="facial_expressions.png" alt="Slide 2" style="width: 100%; display: block;">
            </div>
            <div class="thumbnail-card" onclick="loadSlide(this, 'grooming_slide.png', 'GROOMING STANDARDS', 'SLIDE 3 OF 3')" style="border: 2px solid rgba(255,255,255,0.1); border-radius: 6px; overflow: hidden; cursor: pointer; transition: all 0.2s ease;">
              <img src="grooming_slide.png" alt="Slide 3" style="width: 100%; display: block;">
            </div>
          </div>
        </div>
      </div>
    `
  },
  'dining-etiquette': {
    title: 'Dining Etiquette',
    banner: 'CORPORATE DINING ETIQUETTE',
    html: `
      <div class="intro-grid-2col-leftimg" style="margin-top: 0;">
        <div class="comic-img-panel">
          <img src="comic_dining.png" alt="Dining Etiquette Table Setting">
          <div class="comic-img-caption">TABLE SETTING SCHEMATIC</div>
        </div>
        <div>
          <h3>Formal Table Etiquette</h3>
          <p>I'll admit, learning about table settings and napkin placements initially felt a bit old-fashioned. However, Ms. Priyanka Thirumugam explained that many final interviews and major business deals happen over formal meals, making this an essential skill.</p>
          <p>Table manners are a direct reflection of your social confidence, self-discipline, and attention to detail. When you understand formal dining rules, you can focus on building professional relationships.</p>
        </div>
      </div>

      <h3>Core Dining Guidelines</h3>
      <p>I mapped out the key table guidelines that are expected in formal corporate meals:</p>

      <div class="skills-class-grid">
        <div class="skills-class-col">
          <h4 style="background-color: var(--accent-red); color: #000; margin-bottom: 8px;">1. Basic Manners</h4>
          <ul style="font-size: 0.8rem; margin: 0; padding-left: 15px;">
            <li>Wait for the host or senior client to sit before seating yourself.</li>
            <li>Keep phones and personal bags off the table.</li>
            <li>Sit upright, maintain posture, and keep elbows off the table.</li>
            <li>Chew with your mouth closed and avoid speaking while eating.</li>
          </ul>
        </div>
        <div class="skills-class-col">
          <h4 style="background-color: var(--accent-blue); color: #000; margin-bottom: 8px;">2. Napkins & Cutlery Settings</h4>
          <ul style="font-size: 0.8rem; margin: 0; padding-left: 15px;">
            <li><strong>BMW Rule:</strong> <strong>B</strong>read plate on the left, <strong>M</strong>eal plate in the center, <strong>W</strong>ater glass on the right.</li>
            <li>Use utensils from the outside in as courses are served.</li>
            <li>Dab your mouth gently with the napkin; never rub.</li>
          </ul>
        </div>
        <div class="skills-class-col">
          <h4 style="background-color: var(--accent-green); color: #000; margin-bottom: 8px;">3. Conversation & Closing</h4>
          <ul style="font-size: 0.8rem; margin: 0; padding-left: 15px;">
            <li>Keep discussions polite and avoid controversial topics (politics, salaries).</li>
            <li>Wait until everyone has finished eating before leaving the table.</li>
            <li>Neatly place your napkin to the left of your plate when finishing the meal.</li>
          </ul>
        </div>
      </div>

      <div class="comic-callout" style="border-color: var(--accent-red);">
        <div class="comic-callout-header" style="color: var(--accent-red);">🚨 TABLE MISTAKES TO AVOID</div>
        <ul style="font-size: 0.85rem; margin-top: 5px; display: grid; grid-template-columns: 1fr 1fr; grid-gap: 5px 15px; margin-left: 15px;">
          <li>Speaking with food in your mouth.</li>
          <li>Reaching across the table (ask politely to pass items).</li>
          <li>Texting or checking phone notifications.</li>
          <li>Pushing your plate away when finished.</li>
        </ul>
      </div>

      <div class="highlight-banner-block">
        <h4>LEARNING HIGHLIGHTS</h4>
        <p>This lecture showed me that corporate dining is an extension of the interview process. Mastering basic table rules (like the BMW layout) gives you composure, allowing you to participate in networking lunches and formal business dinners with confidence.</p>
      </div>

      <div style="text-align: center; margin: 30px 0 10px 0;">
        <button class="comic-btn enter-btn" onclick="navigateTo('endScreen')">
          <span class="btn-inner">PROCEED TO THE END! ➔</span>
        </button>
      </div>
    `
  }
};

// Navigating between screens with Y-axis page-flip transitions and synthesised sounds
function navigateTo(screenId) {
  const transitionDiv = document.getElementById('comicTransition');
  const transitionText = document.getElementById('transitionText');
  
  // Play appropriate synthesizer sound effect
  if (screenId === 'endScreen') {
    playExplosionSound();
  } else {
    playFlipSound();
  }
  
  // Random spider sounds for the transition
  const spiderSounds = ['THWIP!', 'ZIP!', 'SWISH!', 'SLING!', 'THWIP!', 'CLING!'];
  const randomSound = spiderSounds[Math.floor(Math.random() * spiderSounds.length)];
  transitionText.textContent = randomSound;

  // Activate THWIP screen overlay
  transitionDiv.classList.add('active');

  // Rotate out the current active screen in 3D
  const currentActive = document.querySelector('.screen.active');
  if (currentActive) {
    currentActive.classList.add('slide-out');
  }

  setTimeout(() => {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
      screen.classList.remove('active');
      screen.classList.remove('slide-out');
    });

    // Show destination screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
      targetScreen.classList.add('active');
    }
    
    // Close overlay
    setTimeout(() => {
      transitionDiv.classList.remove('active');
    }, 250);

  }, 350);
}

// Injects topic content and navigates to Detail View
function openTopic(topicId) {
  const content = topicContents[topicId];
  if (!content) return;

  // Inject content
  document.getElementById('detailTitle').textContent = content.title.toUpperCase();
  document.getElementById('detailPanelBanner').textContent = content.banner;
  document.getElementById('detailContentArea').innerHTML = content.html;

  // Scroll details back to top
  document.getElementById('detailContentArea').scrollTop = 0;

  // Navigate
  navigateTo('detailScreen');
}

// Spark Click Particles Effect
document.body.addEventListener('click', (e) => {
  // Only create burst on buttons, panels, or header items
  const clickable = e.target.closest('.comic-btn, .comic-panel-card, .mini-btn, .back-btn, h1, h2, h3, .theme-btn, .tab-btn');
  if (!clickable) return;

  // Play retro synth click zap sound
  playZapSound();

  createBurst(e.clientX, e.clientY);
});

function createBurst(x, y) {
  const burst = document.createElement('div');
  burst.className = 'click-burst';
  burst.style.left = `${x}px`;
  burst.style.top = `${y}px`;
  
  // Select glowing spider color palette
  const colors = ['#00f0ff', '#ff007f', '#39ff14', '#bd00ff', '#ff0055'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  
  // Create detailed SVG Spiderweb particle
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("class", "burst-svg");
  svg.style.width = "75px";
  svg.style.height = "75px";
  svg.style.filter = `drop-shadow(0px 0px 5px ${randomColor})`;
  
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M50,10 L50,90 M10,50 L90,50 M22,22 L78,78 M22,78 L78,22 M35,50 A15,15 0 0,1 50,35 A15,15 0 0,1 65,50 A15,15 0 0,1 50,65 A15,15 0 0,1 35,50 M25,50 A25,25 0 0,1 50,25 A25,25 0 0,1 75,50 A25,25 0 0,1 50,75 A25,25 0 0,1 25,50");
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", randomColor);
  path.setAttribute("stroke-width", "4");
  path.setAttribute("stroke-linejoin", "round");
  
  svg.appendChild(path);
  burst.appendChild(svg);
  
  const words = ['THWIP!', 'ZIP!', 'SWISH!', 'THUD!', 'CLING!', 'SLING!'];
  const word = words[Math.floor(Math.random() * words.length)];
  
  const text = document.createElement('span');
  text.className = 'burst-text';
  text.innerText = word;

  burst.appendChild(text);
  document.body.appendChild(burst);

  // Remove element after animation finishes
  setTimeout(() => {
    burst.remove();
  }, 600);
}

// Append styling for particle effect dynamically
const particleStyle = document.createElement('style');
particleStyle.textContent = `
  .click-burst {
    position: fixed;
    transform: translate(-50%, -50%);
    pointer-events: none;
    z-index: 10000;
    width: 80px;
    height: 80px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .burst-svg {
    position: absolute;
    animation: burstPop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
  }
  
  .burst-text {
    position: absolute;
    font-family: 'Bangers', cursive;
    font-size: 1.2rem;
    color: #fff;
    transform: rotate(-10deg);
    text-shadow: -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000, 2px 2px 0 #000;
    animation: textPop 0.5s ease-out forwards;
    z-index: 10001;
  }
  
  @keyframes burstPop {
    0% { transform: scale(0) rotate(0deg); opacity: 1; }
    50% { transform: scale(1.3) rotate(15deg); opacity: 1; }
    100% { transform: scale(1) rotate(30deg); opacity: 0; }
  }
  
  @keyframes textPop {
    0% { transform: scale(0) translateY(0) rotate(-10deg); opacity: 1; }
    50% { transform: scale(1.4) translateY(-10px) rotate(-15deg); opacity: 1; }
    100% { transform: scale(1) translateY(-25px) rotate(-5deg); opacity: 0; }
  }
`;
document.head.appendChild(particleStyle);

// Switch between tabs inside details container (e.g. CV writing notes vs resume)
function switchTab(btnElement, tabId) {
  // Remove active class from all tab buttons
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => btn.classList.remove('active'));
  
  // Remove active class from all tab contents
  const tabContents = document.querySelectorAll('.tab-content');
  tabContents.forEach(content => content.classList.remove('active'));
  
  // Activate clicked button
  if (btnElement) btnElement.classList.add('active');
  
  // Show active tab panel
  const targetContent = document.getElementById(tabId);
  if (targetContent) targetContent.classList.add('active');
}

// --- AUDIO SYNTHESIS ENGINE (WEB AUDIO API) ---
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

function playFlipSound() {}
function playZapSound() {}
function playPopSound() {}
function playExplosionSound() {}

// --- THEME SWITCHER LOGIC ---
function setTheme(themeName) {
  document.body.classList.remove('theme-ghost', 'theme-stealth', 'theme-classic');
  
  if (themeName === 'stealth') {
    document.body.classList.add('theme-stealth');
  } else {
    document.body.classList.add('theme-ghost');
    themeName = 'ghost';
  }
  
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  const activeBtn = document.getElementById('themeBtn' + themeName.charAt(0).toUpperCase() + themeName.slice(1));
  if (activeBtn) {
    activeBtn.classList.add('active');
  }
  
  localStorage.setItem('portfolio-theme', themeName);
}

// --- PRINT / PDF CV SYSTEM ---
function printDossier() {
  window.print();
}

// Capture hover events on cards for sound synthesis
document.body.addEventListener('mouseenter', (e) => {
  const card = e.target.closest('.comic-panel-card');
  if (card) {
    playPopSound();
  }
}, true);

// Initialize elements on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Theme setup
  const savedTheme = localStorage.getItem('portfolio-theme') || 'ghost';
  setTheme(savedTheme);

  // Hover highlighting for radial web threads on TOC
  document.querySelectorAll('.toc-screen .comic-panel-card').forEach((card, index) => {
    card.addEventListener('mouseenter', () => {
      const thread = document.querySelector(`.web-thread.thread-${index + 1}`);
      if (thread) thread.classList.add('glow-active');
    });
    card.addEventListener('mouseleave', () => {
      const thread = document.querySelector(`.web-thread.thread-${index + 1}`);
      if (thread) thread.classList.remove('glow-active');
    });
  });
  
  // Start from the cover page naturally (no automatic redirection)
});

// --- INTERACTIVE HUD SLIDESHOW DECK HELPER ---
function loadSlide(thumbElement, imgSrc, slideTitle, slideProgress) {
  // Update main slide image with a subtle fade transit
  const mainImg = document.getElementById('activeSlideImg');
  if (mainImg) {
    mainImg.style.opacity = '0.3';
    setTimeout(() => {
      mainImg.src = imgSrc;
      mainImg.style.opacity = '1';
    }, 150);
  }
  
  // Update title text
  const titleEl = document.getElementById('activeSlideTitle');
  if (titleEl) {
    titleEl.textContent = slideTitle.toUpperCase();
  }
  
  // Update progress page numbering indicator
  const progressEl = titleEl ? titleEl.nextElementSibling : null;
  if (progressEl) {
    progressEl.textContent = slideProgress;
  }
  
  // Update active border glows on slide thumbnails
  const thumbs = document.querySelectorAll('.thumbnail-card');
  thumbs.forEach(thumb => {
    thumb.style.borderColor = 'rgba(255, 255, 255, 0.1)';
    thumb.style.boxShadow = 'none';
    thumb.classList.remove('active');
  });
  
  if (thumbElement) {
    thumbElement.style.borderColor = 'var(--primary-color)';
    thumbElement.style.boxShadow = '0 0 10px var(--primary-color)';
    thumbElement.classList.add('active');
  }
}
