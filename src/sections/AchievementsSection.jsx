import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";

/* ═══════════════════════════════════════════════════════════════
   Inline SVG Icon Components  (no extra libraries needed)
═══════════════════════════════════════════════════════════════ */

const TrophyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
       strokeLinecap="round" strokeLinejoin="round" width={20} height={20}>
    <polyline points="6 9 6 2 18 2 18 9" />
    <path d="M6 9a6 6 0 0 0 12 0" />
    <circle cx={12} cy={20} r={1} />
    <path d="M9 20h6" />
    <path d="M6 2H4a2 2 0 0 0-2 2v1a5 5 0 0 0 5 5" />
    <path d="M18 2h2a2 2 0 0 1 2 2v1a5 5 0 0 1-5 5" />
  </svg>
);

const CertBadgeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
       strokeLinecap="round" strokeLinejoin="round" width={20} height={20}>
    <circle cx={12} cy={8} r={6} />
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

const GoogleColorIcon = () => (
  <svg viewBox="0 0 24 24" width={22} height={22}>
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const MedalIcon = ({ color = "#f97316" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}
       strokeLinecap="round" strokeLinejoin="round" width={20} height={20}>
    <circle cx={12} cy={8} r={6} />
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

const ShieldIcon = ({ color = "#a855f7" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}
       strokeLinecap="round" strokeLinejoin="round" width={20} height={20}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const CopyrightIcon = ({ color = "#22c55e" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}
       strokeLinecap="round" strokeLinejoin="round" width={20} height={20}>
    <circle cx={12} cy={12} r={10} />
    <path d="M14.83 14.83a4 4 0 1 1 0-5.65" />
  </svg>
);

// Udemy "U" wordmark-style icon
const UdemyIcon = () => (
  <svg viewBox="0 0 42 42" width={22} height={22}>
    <rect width={42} height={42} rx={8} fill="#a435f0"/>
    <text x="50%" y="70%" dominantBaseline="middle" textAnchor="middle"
          fontFamily="Arial,sans-serif" fontWeight="bold" fontSize={26} fill="#fff">U</text>
  </svg>
);

// Stack icon for MERN
const MernIcon = () => (
  <svg viewBox="0 0 42 42" width={22} height={22}>
    <rect width={42} height={42} rx={8} fill="#00684a"/>
    <text x="50%" y="68%" dominantBaseline="middle" textAnchor="middle"
          fontFamily="Arial,sans-serif" fontWeight="bold" fontSize={13} fill="#fff">MERN</text>
  </svg>
);

// Oracle red icon
const OracleIcon = () => (
  <svg viewBox="0 0 46 20" width={46} height={20}>
    <rect width={46} height={20} rx={5} fill="#F80000"/>
    <text x="50%" y="72%" dominantBaseline="middle" textAnchor="middle"
          fontFamily="Arial,sans-serif" fontWeight="bold" fontSize={11} fill="#fff">ORACLE</text>
  </svg>
);

// MongoDB leaf
const MongoIcon = () => (
  <svg viewBox="0 0 24 24" width={22} height={22} fill="#4DB33D">
    <path d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291 3.99-11.366c-3.99 1.966-3.99 9.13-3.99 11.366z"/>
  </svg>
);

/* ═══════════════════════════════════════════════════════════════
   Data
═══════════════════════════════════════════════════════════════ */
const achievementsList = [
  {
    icon:  <GoogleColorIcon />,
    badge: "🥇 Finalist",
    title: "Google Agentic AI Hackathon 2025, Bengaluru",
    desc:  "Ranked among the Top 15 teams out of 700+ participants, competing against top students and industry professionals.",
    tag:   "Global Competition",
    color: "#4285F4",
  },
  {
    icon:  <MedalIcon color="#f97316" />,
    badge: "🏆 Winner",
    title: "Best Project Award (Computer Department)",
    desc:  "Recognized for developing a Feedback Analytics System with advanced sentiment analysis and automated insights.",
    tag:   "Departmental Honor",
    color: "#f97316",
  },
  {
    icon:  <ShieldIcon color="#a855f7" />,
    badge: "🥈 Runner-up",
    title: "Smart India Hackathon (SIH) – Internal",
    desc:  "Secured a position in the Top 10 teams, demonstrating strong problem-solving and development skills.",
    tag:   "National Hackathon",
    color: "#a855f7",
  },
  {
    icon:  <CopyrightIcon color="#22c55e" />,
    badge: "©️ Registered",
    title: "Copyright – Report.ai Feedback System",
    desc:  "Officially registered intellectual property for an innovative AI-powered feedback analysis platform.",
    tag:   "Intellectual Property",
    color: "#22c55e",
  },
];

const certificationsList = [
  {
    logo:     <UdemyIcon />,
    provider: "Udemy",
    title:    "Java Programming for Complete Beginners",
    desc:     "Developed a solid understanding of core Java concepts, object-oriented programming, and problem-solving fundamentals.",
    color:    "#a435f0",
  },
  {
    logo:     <MernIcon />,
    provider: "Knowledge Gate",
    title:    "MERN Stack Certification",
    desc:     "Trained in full-stack development using MongoDB, Express.js, React, and Node.js, focusing on building scalable web applications.",
    color:    "#00c073",
  },
  {
    logo:     <OracleIcon />,
    provider: "Oracle Academy",
    title:    "SQL Certification",
    desc:     "Built a strong foundation in relational databases, complex queries, joins, and database optimization techniques.",
    color:    "#F80000",
  },
  {
    logo:     <MongoIcon />,
    provider: "MongoDB University",
    title:    "MongoDB Certification",
    desc:     "Gained hands-on experience in NoSQL data modeling, indexing, and efficient querying techniques.",
    color:    "#4DB33D",
  },
];

const cardVariants = {
  hidden:   { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity:    1,
    y:          0,
    transition: { delay: i * 0.1, duration: 0.45, ease: "easeOut" },
  }),
};

/* ═══════════════════════════════════════════════════════════════
   Component
═══════════════════════════════════════════════════════════════ */
function AchievementsSection() {
  const [hovAch,  setHovAch]  = useState(null);
  const [hovCert, setHovCert] = useState(null);

  return (
    <section id="achievements" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <SectionHeading title="Achievements & Certifications" subtitle="Milestones · Credentials" />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.75rem",
        }}
      >
        {/* ── Box 1 · Achievements ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          style={{
            background:    "linear-gradient(145deg,rgba(15,23,42,0.97),rgba(8,14,30,0.99))",
            border:        "1px solid rgba(103,232,249,0.2)",
            borderRadius:  "18px",
            padding:       "1.6rem",
            boxShadow:     "0 6px 36px rgba(103,232,249,0.07)",
            backdropFilter:"blur(10px)",
          }}
        >
          {/* Header */}
          <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"1.4rem" }}>
            <div style={{
              width:45, height:45, borderRadius:"12px",
              background:"linear-gradient(135deg,#0ea5e9,#0369a1)",
              display:"flex", alignItems:"center", justifyContent:"center",
              color:"#fff", flexShrink:0,
              boxShadow:"0 4px 14px rgba(14,165,233,0.4)",
            }}>
              <TrophyIcon />
            </div>
            <div>
              <h3 style={{ color:"#fff", fontWeight:700, fontSize:"1.1rem", margin:0 }}>Achievements</h3>
              <p  style={{ color:"#64748b", fontSize:"0.75rem", margin:"2px 0 0" }}>Competitions · Awards · IP</p>
            </div>
            <span style={{
              marginLeft:"auto",
              background:"rgba(103,232,249,0.12)",
              border:"1px solid rgba(103,232,249,0.3)",
              color:"#67e8f9",
              borderRadius:"999px",
              padding:"2px 11px",
              fontSize:"0.72rem",
              fontWeight:700,
            }}>
              {achievementsList.length} Items
            </span>
          </div>

          {/* Cards */}
          <div style={{ display:"flex", flexDirection:"column", gap:"0.85rem" }}>
            {achievementsList.map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                onMouseEnter={() => setHovAch(i)}
                onMouseLeave={() => setHovAch(null)}
                style={{
                  display:    "flex",
                  gap:        "12px",
                  padding:    "0.9rem 1rem",
                  borderRadius:"13px",
                  border:     `1px solid ${hovAch === i ? item.color + "55" : "rgba(255,255,255,0.07)"}`,
                  background: hovAch === i
                    ? `linear-gradient(135deg,${item.color}12,rgba(8,14,30,0.8))`
                    : "rgba(255,255,255,0.03)",
                  transform:  hovAch === i ? "translateX(5px)" : "translateX(0)",
                  transition: "all 0.28s ease",
                  cursor:     "default",
                }}
              >
                {/* Icon bubble */}
                <div style={{
                  width:36, height:36, borderRadius:"10px", flexShrink:0,
                  background:`${item.color}1a`,
                  border:`1px solid ${item.color}40`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                }}>
                  {item.icon}
                </div>

                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:"8px", flexWrap:"wrap", marginBottom:"4px" }}>
                    <span style={{
                      fontSize:"0.67rem", fontWeight:700,
                      color:item.color,
                      background:`${item.color}18`,
                      border:`1px solid ${item.color}35`,
                      borderRadius:"999px", padding:"1px 9px",
                    }}>
                      {item.badge}
                    </span>
                    <span style={{ color:"#475569", fontSize:"0.63rem", fontWeight:500 }}>{item.tag}</span>
                  </div>
                  <h4 style={{
                    color:"#e2e8f0", fontWeight:600, fontSize:"0.875rem",
                    margin:"0 0 4px", lineHeight:1.4,
                  }}>
                    {item.title}
                  </h4>
                  <p style={{ color:"#94a3b8", fontSize:"0.775rem", margin:0, lineHeight:1.65 }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Box 2 · Certifications ───────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          style={{
            background:    "linear-gradient(145deg,rgba(15,23,42,0.97),rgba(10,8,30,0.99))",
            border:        "1px solid rgba(251,146,60,0.2)",
            borderRadius:  "18px",
            padding:       "1.6rem",
            boxShadow:     "0 6px 36px rgba(251,146,60,0.07)",
            backdropFilter:"blur(10px)",
          }}
        >
          {/* Header */}
          <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"1.4rem" }}>
            <div style={{
              width:45, height:45, borderRadius:"12px",
              background:"linear-gradient(135deg,#fb923c,#c2410c)",
              display:"flex", alignItems:"center", justifyContent:"center",
              color:"#fff", flexShrink:0,
              boxShadow:"0 4px 14px rgba(251,146,60,0.4)",
            }}>
              <CertBadgeIcon />
            </div>
            <div>
              <h3 style={{ color:"#fff", fontWeight:700, fontSize:"1.1rem", margin:0 }}>Certifications</h3>
              <p  style={{ color:"#64748b", fontSize:"0.75rem", margin:"2px 0 0" }}>Courses · Platforms · Skills</p>
            </div>
            <span style={{
              marginLeft:"auto",
              background:"rgba(251,146,60,0.12)",
              border:"1px solid rgba(251,146,60,0.3)",
              color:"#fb923c",
              borderRadius:"999px",
              padding:"2px 11px",
              fontSize:"0.72rem",
              fontWeight:700,
            }}>
              {certificationsList.length} Items
            </span>
          </div>

          {/* Cards */}
          <div style={{ display:"flex", flexDirection:"column", gap:"0.85rem" }}>
            {certificationsList.map((cert, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                onMouseEnter={() => setHovCert(i)}
                onMouseLeave={() => setHovCert(null)}
                style={{
                  display:    "flex",
                  gap:        "12px",
                  padding:    "0.9rem 1rem",
                  borderRadius:"13px",
                  border:     `1px solid ${hovCert === i ? cert.color + "55" : "rgba(255,255,255,0.07)"}`,
                  background: hovCert === i
                    ? `linear-gradient(135deg,${cert.color}12,rgba(10,8,30,0.8))`
                    : "rgba(255,255,255,0.03)",
                  transform:  hovCert === i ? "translateX(5px)" : "translateX(0)",
                  transition: "all 0.28s ease",
                  cursor:     "default",
                }}
              >
                {/* Provider Logo bubble */}
                <div style={{
                  width:36, height:36, borderRadius:"10px", flexShrink:0,
                  background:`${cert.color}1a`,
                  border:`1px solid ${cert.color}40`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                }}>
                  {cert.logo}
                </div>

                <div style={{ flex:1, minWidth:0 }}>
                  <span style={{
                    display:"inline-block",
                    fontSize:"0.67rem", fontWeight:700,
                    color:cert.color,
                    background:`${cert.color}18`,
                    border:`1px solid ${cert.color}35`,
                    borderRadius:"999px", padding:"1px 9px",
                    marginBottom:"5px",
                  }}>
                    {cert.provider}
                  </span>
                  <h4 style={{
                    color:"#e2e8f0", fontWeight:600, fontSize:"0.875rem",
                    margin:"0 0 4px", lineHeight:1.4,
                  }}>
                    {cert.title}
                  </h4>
                  <p style={{ color:"#94a3b8", fontSize:"0.775rem", margin:0, lineHeight:1.65 }}>
                    {cert.desc}
                  </p>
                </div>

                {/* Verified tick */}
                <div style={{
                  flexShrink:0, alignSelf:"flex-start", marginTop:"4px",
                  width:22, height:22, borderRadius:"50%",
                  background:`${cert.color}1a`,
                  border:`1.5px solid ${cert.color}60`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  color:cert.color, fontSize:"12px", fontWeight:700,
                }}>
                  ✓
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AchievementsSection;
