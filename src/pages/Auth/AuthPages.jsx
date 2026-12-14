import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { isValidEmail, isValidIndianMobile } from '../../utils/validators';

function AuthSplitShell({ eyebrow, title, subtitle, children }) {
  return (
    <div className="py-8 sm:py-12 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-[28px] border border-[#EFE2D5] shadow-elevated overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Fashion Visual */}
        <div className="hidden lg:block lg:col-span-5 relative bg-[#4D2C12] min-h-[540px]">
          <img
            src="/images/prod-purple-saree.jpg"
            alt="Fathima Ladis Collection Banarasi Silk Saree"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2E1A0B]/90 via-[#2E1A0B]/25 to-transparent p-8 flex flex-col justify-end text-[#FDF3EA]">
            <span className="font-script text-2xl text-[#F4C762]">Fathima Ladis Collection</span>
            <p className="font-serif text-2xl text-white mt-1 leading-snug">
              Timeless drapes and handcrafted festive silhouettes.
            </p>
            <p className="text-xs text-[#F6DCC6]/85 mt-2">
              Track orders, save favourites, and enjoy seamless Indian checkout.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          <div className="space-y-2 mb-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A]">
              {eyebrow}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#1C1C1C]">{title}</h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');

  const redirectTo = location.state?.from || '/account';

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = identifier.trim();
    if (!val || (!isValidEmail(val) && !isValidIndianMobile(val))) {
      setError('Enter a valid email address or 10-digit Indian mobile number.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    login({
      name: 'Amina Fathima',
      email: isValidEmail(val) ? val : 'amina.fathima@example.com',
      mobile: isValidIndianMobile(val) ? val : '9876543210',
    });
    showToast('Welcome back to Fathima Ladis Collection!', 'success');
    navigate(redirectTo, { replace: true });
  };

  const handleDemoLogin = () => {
    login({
      name: 'Amina Fathima',
      email: 'amina.fathima@example.com',
      mobile: '9876543210',
    });
    showToast('Signed in as Demo Customer (Amina Fathima)', 'success');
    navigate(redirectTo, { replace: true });
  };

  return (
    <AuthSplitShell
      eyebrow="Member Sign In"
      title="Welcome Back"
      subtitle="Sign in with your mobile number or email to view orders, wishlist, and saved addresses."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-[#D64545]/10 border border-[#D64545]/30 text-xs text-[#D64545]">
            {error}
          </div>
        )}

        <div>
          <label className="text-xs font-medium text-[#7A4A22] block mb-1">
            Mobile Number or Email *
          </label>
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="e.g., 9876543210 or amina@example.com"
            className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
          />
        </div>

        <div>
          <label className="text-xs font-medium text-[#7A4A22] block mb-1">Password *</label>
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (min 6 chars)"
              className="w-full h-11 pl-4 pr-11 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              aria-label={showPass ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A4A22]"
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 cursor-pointer text-[#7A4A22]">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-[#EFE2D5] text-[#D2622A]"
            />
            <span>Remember me</span>
          </label>
          <Link to="/forgot-password" className="text-[#D2622A] font-medium hover:underline">
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full h-12 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors"
        >
          <span>Sign In</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={handleDemoLogin}
          className="w-full h-11 rounded-full border border-[#EFE2D5] bg-[#FDF3EA] hover:bg-[#F6DCC6] text-[#1C1C1C] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
        >
          <Sparkles className="w-4 h-4 text-[#D2622A]" />
          <span>Quick Demo Sign In (Simulated Session)</span>
        </button>

        <div className="pt-3 border-t border-[#EFE2D5] flex flex-wrap items-center justify-between gap-2 text-xs text-[#7A4A22]">
          <span>
            New to Fathima?{' '}
            <Link to="/register" className="font-semibold text-[#D2622A] hover:underline">
              Create Account
            </Link>
          </span>
          <Link to="/checkout" className="font-medium hover:text-[#1C1C1C]">
            Guest Checkout →
          </Link>
        </div>
      </form>
    </AuthSplitShell>
  );
}

export function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: true,
  });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError('Please enter your full name.');
    if (!isValidIndianMobile(form.mobile)) return setError('Enter a valid 10-digit Indian mobile.');
    if (!isValidEmail(form.email)) return setError('Enter a valid email address.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match.');
    if (!form.terms) return setError('Please accept the Terms & Privacy Policy.');

    setError('');
    login({ name: form.name.trim(), email: form.email.trim(), mobile: form.mobile.trim() });
    showToast('Account created! Welcome to Fathima Ladis Collection.', 'success');
    navigate('/account');
  };

  return (
    <AuthSplitShell
      eyebrow="Join Fathima"
      title="Create Account"
      subtitle="Register for faster checkout, saved delivery addresses, and order tracking."
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        {error && (
          <div className="p-3 rounded-xl bg-[#D64545]/10 border border-[#D64545]/30 text-xs text-[#D64545]">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">Full Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Amina Fathima"
              className="w-full h-11 px-3.5 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">Mobile Number *</label>
            <input
              type="tel"
              maxLength={10}
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value.replace(/\D/g, '') })}
              placeholder="10-digit mobile"
              className="w-full h-11 px-3.5 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-[#7A4A22] block mb-1">Email Address *</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full h-11 px-3.5 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">Password *</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Min 6 characters"
                className="w-full h-11 pl-3.5 pr-10 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7A4A22]"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">
              Confirm Password *
            </label>
            <input
              type={showPass ? 'text' : 'password'}
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              placeholder="Re-enter password"
              className="w-full h-11 px-3.5 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>
        </div>

        <label className="flex items-center gap-2 text-xs text-[#7A4A22] cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={form.terms}
            onChange={(e) => setForm({ ...form, terms: e.target.checked })}
            className="w-4 h-4 rounded border-[#EFE2D5] text-[#D2622A]"
          />
          <span>
            I agree to the{' '}
            <Link to="/terms" className="text-[#D2622A] underline">
              Terms
            </Link>{' '}
            &{' '}
            <Link to="/privacy" className="text-[#D2622A] underline">
              Privacy Policy
            </Link>
          </span>
        </label>

        <button
          type="submit"
          className="w-full h-12 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium transition-colors"
        >
          Create Account
        </button>

        <p className="text-xs text-center text-[#7A4A22] pt-2">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#D2622A] hover:underline">
            Sign In
          </Link>
        </p>
      </form>
    </AuthSplitShell>
  );
}

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [stage, setStage] = useState(1);
  const [contact, setContact] = useState('');
  const [otp, setOtp] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [error, setError] = useState('');

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!isValidEmail(contact) && !isValidIndianMobile(contact)) {
      return setError('Enter a valid email or 10-digit Indian mobile number.');
    }
    setError('');
    setStage(2);
    showToast('Demo OTP sent (use 123456 for preview)', 'info');
  };

  const handleReset = (e) => {
    e.preventDefault();
    if (otp.trim().length < 4) return setError('Enter the 6-digit demo OTP (e.g., 123456).');
    if (newPass.length < 6) return setError('New password must be at least 6 characters.');
    if (newPass !== confirmPass) return setError('Passwords do not match.');
    setError('');
    showToast('Password updated! You can now sign in.', 'success');
    navigate('/login');
  };

  return (
    <AuthSplitShell
      eyebrow="Account Recovery"
      title="Reset Password"
      subtitle="Verify your mobile or email via OTP (demonstration UI) to set a new password."
    >
      {error && (
        <div className="mb-4 p-3 rounded-xl bg-[#D64545]/10 border border-[#D64545]/30 text-xs text-[#D64545]">
          {error}
        </div>
      )}

      {stage === 1 ? (
        <form onSubmit={handleSendOtp} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">
              Registered Mobile or Email *
            </label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="9876543210 or amina@example.com"
              className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>
          <button
            type="submit"
            className="w-full h-12 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium"
          >
            Send Verification OTP
          </button>
          <p className="text-xs text-center text-[#7A4A22]">
            Remembered your password?{' '}
            <Link to="/login" className="text-[#D2622A] font-semibold hover:underline">
              Back to Sign In
            </Link>
          </p>
        </form>
      ) : (
        <form onSubmit={handleReset} className="space-y-4">
          <div className="flex items-center gap-2 p-3 rounded-xl bg-[#2E9E5B]/10 text-xs text-[#2E9E5B]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Demo OTP requested for {contact}. Enter any 4–6 digits (e.g., 123456).</span>
          </div>

          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">OTP Code *</label>
            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
              placeholder="123456"
              className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm tracking-widest focus:outline-none focus:border-[#D2622A]"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">New Password *</label>
            <input
              type="password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="Min 6 characters"
              className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#7A4A22] block mb-1">
              Confirm New Password *
            </label>
            <input
              type="password"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              placeholder="Confirm new password"
              className="w-full h-11 px-4 rounded-xl bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
            />
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium"
          >
            Reset Password
          </button>
        </form>
      )}
    </AuthSplitShell>
  );
}
