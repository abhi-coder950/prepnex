import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PrepNexLogo from '../components/PrepNexLogo';
import { GoogleLogin } from '@react-oauth/google';
import { ArrowRight, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

const Register = () => {
  const { user, loading, register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    }
  }, [user, loading, navigate]);

  const [step, setStep] = useState(1);
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [course, setCourse] = useState('BCA');
  const [branch, setBranch] = useState('');
  const [cgpa, setCgpa] = useState('');
  const [graduationYear, setGraduationYear] = useState('2026');
  const [skillsText, setSkillsText] = useState('');

  const nextStep = () => {
    setFormError('');
    if (step === 1) {
      if (!name || !email || !password || !confirmPassword) {
        setFormError('Please fill in all personal details.');
        return;
      }
      if (password !== confirmPassword) {
        setFormError('Passwords do not match.');
        return;
      }
      if (password.length < 6) {
        setFormError('Password must be at least 6 characters.');
        return;
      }
      setStep(2);
    }
  };

  const prevStep = () => {
    setStep(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (step === 1) {
      nextStep();
      return;
    }

    if (!branch.trim() || !cgpa) {
      setFormError('Please enter your branch and CGPA.');
      return;
    }
    const parsedCgpa = parseFloat(cgpa);
    if (isNaN(parsedCgpa) || parsedCgpa < 0 || parsedCgpa > 10) {
      setFormError('Please enter a valid CGPA between 0.0 and 10.0.');
      return;
    }

    setIsLoading(true);
    const skills = skillsText
      ? skillsText.split(',').map((s) => s.trim().toUpperCase()).filter((s) => s.length > 0)
      : [];

    const userData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      course,
      branch: branch.trim(),
      cgpa: parsedCgpa,
      graduationYear: parseInt(graduationYear, 10) || 2026,
      skills,
    };

    try {
      await register(userData);
      navigate('/dashboard');
    } catch (err) {
      setFormError(err.message || 'Registration failed. Please check your details.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-zinc-100 flex flex-col items-center justify-center p-4 sm:p-6 overflow-x-hidden">
      <div className="w-full max-w-[440px] mb-5 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 border border-white/[0.08] hover:border-white/[0.16] px-2.5 py-1.5 rounded-md transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>
        <PrepNexLogo size="sm" />
      </div>

      <div className="w-full max-w-[440px] bg-[#111216] p-6 sm:p-7 rounded-xl border border-white/[0.08] space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-zinc-50 tracking-[-0.02em]">
              Create your{' '}
              <span className="bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
                PrepNex
              </span>{' '}
              account
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              {step === 1 ? 'Step 1 of 2 · Account credentials' : 'Step 2 of 2 · Academic details'}
            </p>
          </div>
          <div className="flex gap-1.5 pt-1.5">
            <span className={`h-1 rounded-full transition-all ${step === 1 ? 'w-6 bg-blue-500' : 'w-4 bg-zinc-700'}`} />
            <span className={`h-1 rounded-full transition-all ${step === 2 ? 'w-6 bg-blue-500' : 'w-4 bg-zinc-700'}`} />
          </div>
        </div>

        {formError && (
          <div className="flex items-start gap-2 bg-rose-500/10 border border-rose-500/20 text-rose-300 px-3 py-2.5 rounded-lg text-xs">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{formError}</span>
          </div>
        )}

        {step === 1 && (
          <>
            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={async (credentialResponse) => {
                  setFormError('');
                  setIsLoading(true);
                  try {
                    await loginWithGoogle(credentialResponse);
                    navigate('/dashboard');
                  } catch (err) {
                    setFormError(err.message || 'Google sign-up failed. Please try again.');
                  } finally {
                    setIsLoading(false);
                  }
                }}
                onError={() => {
                  setFormError('Google sign-up was unsuccessful. Please try again.');
                }}
                theme="outline"
                shape="rectangular"
                size="large"
                width="260"
                text="signup_with"
              />
            </div>

            <div className="relative flex items-center gap-3">
              <div className="flex-1 h-px bg-white/[0.07]" />
              <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-medium">
                or register with email
              </span>
              <div className="flex-1 h-px bg-white/[0.07]" />
            </div>
          </>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">Full name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full px-3 py-2 rounded-lg saas-input text-sm"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aarav@example.com"
                  className="w-full px-3 py-2 rounded-lg saas-input text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3 py-2 rounded-lg saas-input text-sm"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Confirm password</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3 py-2 rounded-lg saas-input text-sm"
                    required
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={nextStep}
                className="w-full saas-btn-primary h-10 mt-2 text-sm"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Degree</label>
                  <select
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg saas-input text-sm"
                  >
                    <option value="BCA" className="bg-[#111216] text-zinc-100">BCA</option>
                    <option value="B.Tech" className="bg-[#111216] text-zinc-100">B.Tech</option>
                    <option value="MCA" className="bg-[#111216] text-zinc-100">MCA</option>
                    <option value="B.Sc" className="bg-[#111216] text-zinc-100">B.Sc</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Graduation year</label>
                  <select
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg saas-input text-sm"
                  >
                    <option value="2025" className="bg-[#111216] text-zinc-100">2025</option>
                    <option value="2026" className="bg-[#111216] text-zinc-100">2026</option>
                    <option value="2027" className="bg-[#111216] text-zinc-100">2027</option>
                    <option value="2028" className="bg-[#111216] text-zinc-100">2028</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Branch / Major</label>
                  <input
                    type="text"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    placeholder="Computer Science"
                    className="w-full px-3 py-2 rounded-lg saas-input text-sm"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">CGPA</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="10"
                    value={cgpa}
                    onChange={(e) => setCgpa(e.target.value)}
                    placeholder="8.50"
                    className="w-full px-3 py-2 rounded-lg saas-input text-sm tabular-nums"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">
                  Skills <span className="text-zinc-500 font-normal">(comma-separated)</span>
                </label>
                <input
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  placeholder="React, Java, Python, SQL"
                  className="w-full px-3 py-2 rounded-lg saas-input text-sm"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex-1 saas-btn-secondary h-10 text-sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 saas-btn-primary h-10 text-sm"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Creating…
                    </>
                  ) : (
                    'Create account'
                  )}
                </button>
              </div>
            </div>
          )}

          <p className="text-center text-xs text-zinc-500 pt-4 border-t border-white/[0.06]">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
