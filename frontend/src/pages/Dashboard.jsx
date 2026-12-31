import { getAuthToken } from '../utils/authStorage';
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import {
  BookOpen,
  Code,
  FileText,
  TrendingUp,
  Clock,
  ArrowUpRight,
  MessageSquare,
  Target,
  User,
  Flame,
  Building2,
  Bookmark,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user, apiUrl } = useAuth();

  const [stats, setStats] = useState({
    aptitudeCount: 0,
    avgAptitude: 0,
    codingCount: 0,
    avgCoding: 0,
    latestResumeScore: 0,
    readinessScore: 0,
    interviewReviewed: 0,
    interviewTopics: 0,
  });

  const [scoreHistory, setScoreHistory] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [dailyStreak, setDailyStreak] = useState(0);
  const [loading, setLoading] = useState(true);
  const [displayStats, setDisplayStats] = useState({
    aptitudeCount: 0,
    codingCount: 0,
    avgAptitude: 0,
    avgCoding: 0,
    readinessScore: 0,
    latestResumeScore: 0,
  });

  const profileCompletion = React.useMemo(() => {
    if (!user) return 0;
    const fields = [
      user.name,
      user.mobile,
      user.dob,
      user.gender,
      user.city,
      user.state,
      user.linkedinUrl,
      user.githubUrl,
      user.collegeName,
      user.academicDetails?.course,
      user.academicDetails?.branch,
      user.academicDetails?.cgpa,
      user.academicDetails?.graduationYear,
      user.placementGoals?.targetRole,
      user.placementGoals?.dreamCompany,
      user.resumePath,
    ];
    const skillBonus = user.skills?.length > 0 ? 1 : 0;
    const filled = fields.filter((f) => f && String(f).trim() !== '').length + skillBonus;
    return Math.round((filled / (fields.length + 1)) * 100);
  }, [user]);

  useEffect(() => {
    const animateValue = (key, target, duration = 600) => {
      const increment = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + increment, target);
        setDisplayStats((prev) => ({ ...prev, [key]: Math.round(current) }));
        if (current >= target) clearInterval(timer);
      }, 16);
    };
    if (!loading) {
      animateValue('aptitudeCount', stats.aptitudeCount);
      animateValue('codingCount', stats.codingCount);
      animateValue('avgAptitude', stats.avgAptitude);
      animateValue('avgCoding', stats.avgCoding);
      animateValue('readinessScore', stats.readinessScore);
      animateValue('latestResumeScore', stats.latestResumeScore);
    }
  }, [loading, stats]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = getAuthToken();
      if (!token) return;

      try {
        const [aptRes, codeRes, resumeRes] = await Promise.all([
          fetch(`${apiUrl}/aptitude/history`, { headers: { Authorization: `Bearer ${token}` } }),
          fetch(`${apiUrl}/coding/history`, { headers: { Authorization: `Bearer ${token}` } }),
          fetch(`${apiUrl}/resume/history`, { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        const [aptData, codeData, resumeData] = await Promise.all([
          aptRes.json(),
          codeRes.json(),
          resumeRes.json(),
        ]);

        const aptHistory = aptData.success ? aptData.history : [];
        const codingHistory = codeData.success ? codeData.history : [];
        const resumeHistory = resumeData.success ? resumeData.history : [];

        const aptCount = aptHistory.length;
        const codeCount = codingHistory.length;

        const avgApt =
          aptCount > 0
            ? Math.round(aptHistory.reduce((sum, r) => sum + r.score, 0) / aptCount)
            : 0;

        const avgCode =
          codeCount > 0
            ? Math.round(codingHistory.reduce((sum, r) => sum + r.score, 0) / codeCount)
            : 0;

        const resumeScore = resumeHistory.length > 0 ? resumeHistory[0].score : 0;

        let interviewReviewed = 0;
        let interviewTopics = 0;
        try {
          const storedHr = JSON.parse(localStorage.getItem('interview_hr_reviewed') || '[]');
          const storedTopics = JSON.parse(localStorage.getItem('interview_topics_explored') || '[]');
          interviewReviewed = Array.isArray(storedHr) ? storedHr.length : 0;
          interviewTopics = Array.isArray(storedTopics) ? storedTopics.length : 0;
        } catch {
          // ignore
        }

        let readiness = 0;
        let dividers = 0;
        if (avgApt > 0) {
          readiness += avgApt * 0.35;
          dividers += 0.35;
        }
        if (avgCode > 0) {
          readiness += avgCode * 0.35;
          dividers += 0.35;
        }
        if (interviewReviewed > 0) {
          const interviewScore = Math.min(
            100,
            Math.round((interviewReviewed / 5) * 50 + (interviewTopics / 4) * 50)
          );
          readiness += interviewScore * 0.15;
          dividers += 0.15;
        }
        if (resumeScore > 0) {
          readiness += resumeScore * 0.15;
          dividers += 0.15;
        }

        const finalReadiness = dividers > 0 ? Math.round(readiness / dividers) : 0;

        setStats({
          aptitudeCount: aptCount,
          avgAptitude: avgApt,
          codingCount: codeCount,
          avgCoding: avgCode,
          latestResumeScore: resumeScore,
          readinessScore: finalReadiness,
          interviewReviewed,
          interviewTopics,
        });

        const mergedHistory = [];
        aptHistory.forEach((item) => {
          mergedHistory.push({
            date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            timestamp: new Date(item.date).getTime(),
            score: item.score,
            type: 'Aptitude',
          });
        });
        codingHistory.forEach((item) => {
          mergedHistory.push({
            date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            timestamp: new Date(item.date).getTime(),
            score: item.score,
            type: 'Coding',
          });
        });
        mergedHistory.sort((a, b) => a.timestamp - b.timestamp);
        setScoreHistory(mergedHistory.slice(-10));

        const activities = [];
        aptHistory.slice(0, 3).forEach((a) => {
          activities.push({
            title: `${a.category} assessment`,
            desc: `Scored ${a.score}% (${a.correctAnswers}/${a.totalQuestions} correct)`,
            date: new Date(a.date),
            icon: BookOpen,
          });
        });
        codingHistory.slice(0, 3).forEach((c) => {
          activities.push({
            title: `${c.category} submission`,
            desc: `Passed ${c.score}% of test cases`,
            date: new Date(c.date),
            icon: Code,
          });
        });
        resumeHistory.slice(0, 1).forEach((r) => {
          activities.push({
            title: 'AI resume analysis',
            desc: `ATS score: ${r.score}/100`,
            date: new Date(r.analyzedAt),
            icon: FileText,
          });
        });

        try {
          const reviewedHr = JSON.parse(localStorage.getItem('interview_hr_reviewed') || '[]');
          const exploredTopics = JSON.parse(localStorage.getItem('interview_topics_explored') || '[]');
          if (Array.isArray(reviewedHr) && reviewedHr.length > 0) {
            activities.push({
              title: `Reviewed ${reviewedHr.length} HR question${reviewedHr.length > 1 ? 's' : ''}`,
              desc: 'Behavioral interview practice',
              date: new Date(localStorage.getItem('interview_last_activity') || Date.now()),
              icon: MessageSquare,
            });
          }
          if (Array.isArray(exploredTopics) && exploredTopics.length > 0) {
            activities.push({
              title: `Explored ${exploredTopics.length} core CS topic${exploredTopics.length > 1 ? 's' : ''}`,
              desc: 'Technical interview study',
              date: new Date(localStorage.getItem('interview_last_activity') || Date.now()),
              icon: MessageSquare,
            });
          }
        } catch {
          // ignore
        }

        activities.sort((a, b) => b.date - a.date);
        setRecentActivities(activities.slice(0, 5));

        const dayKey = (d) => {
          const dt = new Date(d);
          if (Number.isNaN(dt.getTime())) return null;
          return `${dt.getFullYear()}-${dt.getMonth()}-${dt.getDate()}`;
        };
        const activeDays = new Set(activities.map((a) => dayKey(a.date)).filter(Boolean));
        let streak = 0;
        const cursor = new Date();
        if (!activeDays.has(dayKey(cursor))) {
          cursor.setDate(cursor.getDate() - 1);
        }
        while (activeDays.has(dayKey(cursor))) {
          streak++;
          cursor.setDate(cursor.getDate() - 1);
        }
        setDailyStreak(streak);
      } catch (err) {
        console.error('Error fetching dashboard statistics:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [apiUrl]);

  const interviewTotal = stats.interviewReviewed + stats.interviewTopics;

  const metricCards = [
    {
      label: 'Profile',
      value: `${profileCompletion}%`,
      meta: profileCompletion >= 80 ? 'Ready for drives' : 'Complete remaining fields',
      to: '/profile',
      icon: User,
      progress: profileCompletion,
    },
    {
      label: 'Aptitude',
      value: `${displayStats.aptitudeCount}`,
      unit: displayStats.aptitudeCount === 1 ? 'test' : 'tests',
      meta: `Average score ${displayStats.avgAptitude}%`,
      to: '/aptitude',
      icon: BookOpen,
    },
    {
      label: 'Coding',
      value: `${displayStats.codingCount}`,
      unit: 'solved',
      meta: `Average pass ${displayStats.avgCoding}%`,
      to: '/coding',
      icon: Code,
    },
    {
      label: 'Resume ATS',
      value: displayStats.latestResumeScore > 0 ? `${displayStats.latestResumeScore}` : '—',
      unit: displayStats.latestResumeScore > 0 ? '/100' : '',
      meta: stats.latestResumeScore > 0 ? 'Latest AI scan' : 'Upload to analyze',
      to: '/resume',
      icon: FileText,
    },
    {
      label: 'Interview',
      value: `${interviewTotal}`,
      unit: interviewTotal === 1 ? 'item' : 'items',
      meta: `${stats.interviewReviewed} HR · ${stats.interviewTopics} topics`,
      to: '/interview',
      icon: MessageSquare,
    },
    {
      label: 'Placement Prep',
      value: '16',
      unit: 16 === 1 ? 'track' : 'tracks',
      meta: 'Course-wise roadmaps',
      to: '/placement',
      icon: Target,
    },
  ];

  return (
    <div className="min-h-screen bg-transparent text-zinc-100 flex">
      <Sidebar />

      <div className="flex-1 pl-0 lg:pl-60 pt-14 w-full min-w-0 overflow-x-hidden">
        <Navbar title="Dashboard" />

        <main className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-6xl mx-auto">
          <div className="flex items-center justify-end">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] text-xs font-medium text-zinc-300 tabular-nums">
              <Flame className="h-3.5 w-3.5 text-amber-400" strokeWidth={1.85} />
              <span>{dailyStreak} day streak</span>
            </div>
          </div>

          {/* Header Overview Card */}
          <section className="bg-[#111216] border border-white/[0.08] rounded-xl p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="min-w-0">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-zinc-50">
                Welcome back,{' '}
                <span className="bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
                  {user?.name?.split(' ')[0] || 'Student'}
                </span>
              </h2>
              <p className="text-sm text-zinc-400 mt-1 max-w-lg">
                Your live placement readiness summary across aptitude, coding, resume review, and interviews.
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-3.5">
                {user?.academicDetails?.course && (
                  <span className="saas-badge">
                    {user.academicDetails.course}
                    {user.academicDetails.branch ? ` · ${user.academicDetails.branch}` : ''}
                  </span>
                )}
                {user?.collegeName && (
                  <span className="saas-badge text-zinc-400">{user.collegeName}</span>
                )}
              </div>
            </div>

            {/* Readiness Ring */}
            <div className="flex items-center gap-4 bg-[#0C0D10] border border-white/[0.07] px-4 py-3 rounded-lg shrink-0 w-full md:w-auto">
              <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-white/[0.08]"
                    strokeWidth="2.75"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-emerald-400/90 transition-all duration-700 ease-out"
                    strokeWidth="2.75"
                    strokeDasharray={`${displayStats.readinessScore}, 100`}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <span className="text-xs font-semibold text-zinc-50 tabular-nums">
                  {displayStats.readinessScore}%
                </span>
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-200">Placement Readiness</p>
                <p className="text-[11px] text-zinc-500 mt-0.5">Weighted across all modules</p>
              </div>
            </div>
          </section>

          {/* Compact Metric Grid (2 cols mobile, 3 cols desktop) */}
          <section className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {metricCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  to={card.to}
                  className="group bg-[#111216] hover:bg-[#14171E] border border-white/[0.08] hover:border-blue-500/25 rounded-xl p-4 sm:p-5 transition-colors flex flex-col justify-between min-h-[116px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                      <Icon className="h-3.5 w-3.5 text-zinc-500 group-hover:text-zinc-300 transition-colors" strokeWidth={1.75} />
                      <span className="truncate">{card.label}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600 group-hover:text-zinc-300 transition-colors shrink-0" />
                  </div>

                  <div className="mt-3">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-semibold tracking-[-0.02em] text-sky-300 tabular-nums leading-none">
                        {card.value}
                      </span>
                      {card.unit && (
                        <span className="text-xs text-zinc-500">{card.unit}</span>
                      )}
                    </div>

                    {typeof card.progress === 'number' ? (
                      <div className="w-full bg-white/[0.06] rounded-full h-1 mt-2.5 overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-full transition-all duration-500"
                          style={{ width: `${card.progress}%` }}
                        />
                      </div>
                    ) : (
                      <p className="text-[11px] text-zinc-500 mt-2 truncate">{card.meta}</p>
                    )}
                  </div>
                </Link>
              );
            })}
          </section>

          {/* Chart & Activity Row */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Performance Chart */}
            <div className="bg-[#111216] border border-white/[0.08] rounded-xl p-5 lg:col-span-2 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-5">
                <div>
                  <h3 className="text-sm font-medium text-zinc-100">Performance trend</h3>
                  <p className="text-xs text-zinc-500 mt-0.5">Recent aptitude and coding scores</p>
                </div>
                <Clock className="h-4 w-4 text-zinc-600" />
              </div>

              <div className="h-[240px] w-full flex-1">
                {scoreHistory.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={scoreHistory} margin={{ top: 6, right: 8, left: -24, bottom: 0 }}>
                      <defs>
                        <linearGradient id="prepScoreFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.18} />
                          <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                      <XAxis dataKey="date" stroke="#71717A" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis domain={[0, 100]} stroke="#71717A" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#14161B',
                          borderColor: 'rgba(255,255,255,0.1)',
                          borderRadius: '8px',
                          color: '#FAFAFA',
                          fontSize: '12px',
                          boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="score"
                        stroke="#3B82F6"
                        strokeWidth={1.75}
                        fillOpacity={1}
                        fill="url(#prepScoreFill)"
                        name="Score (%)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-center border border-dashed border-white/[0.08] rounded-lg px-4">
                    <TrendingUp className="h-5 w-5 text-zinc-600 mb-2" />
                    <p className="text-xs font-medium text-zinc-300">No attempts yet</p>
                    <p className="text-[11px] text-zinc-500 mt-1">
                      Take an aptitude test or submit a coding solution to populate your chart.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-[#111216] border border-white/[0.08] rounded-xl p-5 flex flex-col">
              <div className="mb-4">
                <h3 className="text-sm font-medium text-zinc-100">Recent activity</h3>
                <p className="text-xs text-zinc-500 mt-0.5">Latest sessions across modules</p>
              </div>

              <div className="flex-1 divide-y divide-white/[0.05]">
                {recentActivities.length > 0 ? (
                  recentActivities.map((act, idx) => {
                    const ActIcon = act.icon;
                    return (
                      <div key={idx} className="flex items-start gap-3 py-3 first:pt-1 last:pb-0">
                        <div className="mt-0.5 p-1.5 rounded-md bg-white/[0.04] border border-white/[0.07] text-zinc-400 shrink-0">
                          <ActIcon className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-zinc-200 truncate">{act.title}</p>
                          <p className="text-[11px] text-zinc-500 mt-0.5 truncate">{act.desc}</p>
                          <p className="text-[10px] text-zinc-600 mt-1 tabular-nums">
                            {new Date(act.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="h-full min-h-[140px] flex items-center justify-center text-xs text-zinc-500">
                    No recent activity recorded.
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Quick Shortcuts */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: 'Company Prep Packs', desc: '20+ recruiters + AI generator', to: '/hub/companies', icon: Building2 },
              { label: 'Saved Questions', desc: 'Review bookmarked weak areas', to: '/saved', icon: Bookmark },
              { label: 'Resume Analyzer', desc: 'Run ATS check & get fixes', to: '/resume', icon: FileText },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#0E0F12] hover:bg-[#14171E] border border-white/[0.07] hover:border-blue-500/25 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="h-4 w-4 text-zinc-400 group-hover:text-sky-400 transition-colors shrink-0" strokeWidth={1.75} />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-200 truncate">{item.label}</p>
                      <p className="text-[11px] text-zinc-500 truncate">{item.desc}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600 group-hover:text-zinc-300 shrink-0" />
                </Link>
              );
            })}
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
