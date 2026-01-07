import React from 'react';
import { useCoach } from '../../context/CoachContext';
import { 
  FaEnvelope, FaPhone, FaUserTie, FaMedal, FaLinkedin, 
  FaFacebook, FaInstagram, FaChartLine, FaTrophy, 
  FaGraduationCap, FaCalendarAlt, FaUsers, FaGlobe , FaBrain
} from 'react-icons/fa';

const CoachProfile = () => {
  const { coach } = useCoach();

  // Sample data - replace with actual data from your context
  const stats = {
    winRate: 78,
    sessions: 245,
    players: 32
  };

  const experiences = [
    { id: 1, role: "Head Coach", club: "FC Barcelona", period: "2018-2021" },
    { id: 2, role: "Assistant Coach", club: "Real Madrid", period: "2015-2018" },
    { id: 3, role: "Youth Coach", club: "Atletico Madrid", period: "2012-2015" }
  ];

  const certifications = [
    { id: 1, name: "UEFA Pro License", year: "2018" },
    { id: 2, name: "FIFA Technical Director", year: "2016" },
    { id: 3, name: "Sports Science Diploma", year: "2014" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">Coach Profile</h1>
          <div className="w-24 h-1 bg-purple-500 mx-auto mt-2 rounded-full"></div>
        </div>
        
        {/* Main Profile Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-2xl shadow-xl border border-purple-600 p-6 sticky top-6">
              <div className="flex flex-col items-center">
                <div className="relative mb-4">
                  {coach.profilePicture ? (
                    <img
                      src={coach.profilePicture}
                      alt="Profile"
                      className="w-40 h-40 rounded-full object-cover border-4 border-purple-400 shadow-lg"
                    />
                  ) : (
                    <div className="w-40 h-40 rounded-full bg-gradient-to-r from-purple-400 to-purple-600 flex items-center justify-center text-6xl text-white font-bold border-4 border-white shadow-xl">
                      {coach.name[0]}
                    </div>
                  )}
                  <span className="absolute -bottom-2 -right-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-4 py-2 rounded-full flex items-center text-sm font-bold shadow-lg">
                    <FaMedal className="mr-2" /> PRO COACH
                  </span>
                </div>
                
                <h2 className="text-2xl font-extrabold text-white mb-1 flex items-center gap-2">
                  <FaUserTie className="text-purple-400" /> {coach.name}
                </h2>
                
                <div className="text-purple-300 font-medium mb-3">Senior Football Coach</div>
                
                <div className="flex flex-col gap-2 mb-4 text-purple-200 w-full max-w-xs">
                  <div className="flex items-center gap-3 p-3 bg-slate-900 rounded-lg border border-purple-600">
                    <FaEnvelope className="text-purple-400 flex-shrink-0" />
                    <span className="truncate">{coach.email}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-900 rounded-lg border border-purple-600">
                    <FaPhone className="text-purple-400 flex-shrink-0" />
                    <span>{coach.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-900 rounded-lg border border-purple-600">
                    <FaGlobe className="text-purple-400 flex-shrink-0" />
                    <span>Madrid, Spain</span>
                  </div>
                </div>
                
                <div className="flex gap-4 mt-2 mb-6">
                  <a href="#" className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white hover:bg-purple-700 transition">
                    <FaLinkedin size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white hover:bg-purple-700 transition">
                    <FaFacebook size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white hover:bg-purple-700 transition">
                    <FaInstagram size={18} />
                  </a>
                </div>
                
                <div className="w-full">
                  <h3 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                    <FaChartLine className="text-purple-400" /> Stats
                  </h3>
                  <div className="grid grid-cols-3 gap-2 mb-6">
                    <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-3 text-center border border-purple-500">
                      <div className="text-2xl font-bold text-white">{stats.winRate}%</div>
                      <div className="text-xs text-purple-200">Win Rate</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-3 text-center border border-green-500">
                      <div className="text-2xl font-bold text-white">{stats.sessions}</div>
                      <div className="text-xs text-green-200">Sessions</div>
                    </div>
                    <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-3 text-center border border-amber-400">
                      <div className="text-2xl font-bold text-white">{stats.players}</div>
                      <div className="text-xs text-amber-200">Players</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Detailed Sections */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <div className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-2xl shadow-xl border border-purple-600 p-6">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2 pb-2 border-b border-purple-600">
                <FaUserTie className="text-purple-400" /> Professional Profile
              </h3>
              <p className="text-purple-200 leading-relaxed text-lg">
                {coach.bio || "Dedicated football coach with 12+ years of experience in professional football academies. Specialized in youth development and tactical training. UEFA Pro License holder with a proven track record of developing players for professional leagues. Passionate about implementing modern training methodologies and data-driven approaches to maximize player potential."}
              </p>
            </div>
            
            {/* Coaching Philosophy */}
            <div className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-2xl shadow-xl border border-purple-600 p-6">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-2 pb-2 border-b border-purple-600">
                <FaBrain className="text-purple-400" /> Coaching Philosophy
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-purple-900 p-4 rounded-lg border border-purple-500">
                  <h4 className="font-bold text-purple-200 mb-2">Player Development</h4>
                  <p className="text-sm text-purple-100">
                    Focus on individual growth through personalized training programs and continuous feedback.
                  </p>
                </div>
                <div className="bg-green-900 p-4 rounded-lg border border-green-500">
                  <h4 className="font-bold text-green-200 mb-2">Tactical Approach</h4>
                  <p className="text-sm text-green-100">
                    Implement modern possession-based systems with high pressing and quick transitions.
                  </p>
                </div>
                <div className="bg-amber-900 p-4 rounded-lg border border-amber-500">
                  <h4 className="font-bold text-amber-200 mb-2">Mental Conditioning</h4>
                  <p className="text-sm text-amber-100">
                    Build resilience and competitive mindset through psychological training techniques.
                  </p>
                </div>
                <div className="bg-purple-900 p-4 rounded-lg border border-purple-500">
                  <h4 className="font-bold text-purple-200 mb-2">Team Culture</h4>
                  <p className="text-sm text-purple-100">
                    Foster leadership, accountability and strong team cohesion through group activities.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Experience */}
            <div className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-2xl shadow-xl border border-purple-600 p-6">
              <h3 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-purple-600 flex items-center gap-2">
                <FaCalendarAlt className="text-purple-400" /> Professional Experience
              </h3>
              <div className="space-y-4">
                {experiences.map(exp => (
                  <div key={exp.id} className="flex gap-4 pb-4 border-b border-purple-700 last:border-0 last:pb-0">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center text-white">
                      <FaUsers size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-white">{exp.role}</h4>
                      <div className="text-purple-300 font-medium">{exp.club}</div>
                      <div className="text-purple-200 text-sm">{exp.period}</div>
                      <p className="text-purple-100 mt-2 text-sm">
                        Led first team to 3 consecutive league titles and implemented youth academy restructuring.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Certifications */}
            <div className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-2xl shadow-xl border border-purple-600 p-6">
              <h3 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-purple-600 flex items-center gap-2">
                <FaGraduationCap className="text-purple-400" /> Certifications
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certifications.map(cert => (
                  <div key={cert.id} className="flex gap-3 p-4 bg-slate-900 rounded-xl border border-purple-600">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white">
                      <FaTrophy size={16} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{cert.name}</h4>
                      <div className="text-purple-200 text-sm">{cert.year}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Coaching Methodology */}
            <div className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-2xl shadow-xl border border-purple-600 p-6">
              <h3 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-purple-600">
                Training Methodology
              </h3>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-white mt-1">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Technical Drills</h4>
                    <p className="text-purple-200 text-sm">
                      Position-specific exercises focusing on ball control, passing accuracy, and shooting technique.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-white mt-1">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Tactical Sessions</h4>
                    <p className="text-purple-200 text-sm">
                      Video analysis and on-field scenarios to develop game intelligence and decision-making.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-white mt-1">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Physical Conditioning</h4>
                    <p className="text-purple-200 text-sm">
                      Customized fitness programs targeting endurance, strength, and injury prevention.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoachProfile;