import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, ShieldAlert, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { useToast } from '../../../context/ToastContext';
import { ADMIN_ROLES, DEMO_ADMIN_USER } from '../../../data/adminData';
import { isValidEmail } from '../../../utils/validators';

function AdminAuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-[#F7F7F7] flex flex-col justify-center py-10 px-4">
      <div className="max-w-md w-full mx-auto space-y-5">
        <div className="text-center space-y-1.5">
          <Link to="/" className="inline-block">
            <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-[0.06em] text-[#1C1C1C]">
              FATHIMA
            </span>
          </Link>
          <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#D2622A]">
            Ladis Collection • Admin Portal
          </p>
        </div>

        <div className="bg-white rounded-[22px] border border-[#EAEAEA] shadow-soft p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-semibold text-[#1C1C1C]">{title}</h1>
            <p className="text-xs sm:text-sm text-[#7A4A22]">{subtitle}</p>
          </div>

          <div className="p-3 rounded-xl bg-[#FDF3EA] border border-[#F6DCC6] flex items-start gap-2.5 text-[11px] text-[#7A4A22]">
            <ShieldAlert className="w-4 h-4 text-[#D2622A] shrink-0 mt-0.5" />
            <span>
              Frontend prototype authentication only. Production permissions and tokens must be
              enforced on the backend.
            </span>
          </div>

          {children}
        </div>

        <p className="text-center text-xs text-[#7A4A22]">
          <Link to="/" className="hover:text-[#D2622A] underline">
            ← Return to Customer Storefront
          </Link>
        </p>
      </div>
    </div>
  );
}

export function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginAdmin, sessionExpired } = useAdmin();
  const { showToast } = useToast();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [roleId, setRoleId] = useState('super_admin');
  const [showPass, setShowPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');

  const redirectTo = location.state?.from || '/admin/dashboard';

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = identifier.trim();
    if (!val || (!isValidEmail(val) && val.length < 3)) {
      setError('Enter a valid admin email or username.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    loginAdmin({
      email: isValidEmail(val) ? val : DEMO_ADMIN_USER.email,
      name: isValidEmail(val) ? DEMO_ADMIN_USER.name : val,
      roleId,
      rememberMe,
    });
    showToast('Signed in to Fathima Admin Console', 'success');
    navigate(redirectTo, { replace: true });
  };

  const handleDemoFillAndLogin = () => {
    loginAdmin({
      email: DEMO_ADMIN_USER.email,
      name: DEMO_ADMIN_USER.name,
      roleId,
      rememberMe: true,
    });
    showToast(`Signed in as Demo ${ADMIN_ROLES.find((r) => r.id === roleId)?.name}`, 'success');
    navigate(redirectTo, { replace: true });
  };

  return (
    <AdminAuthShell
      title="Welcome Back, Admin"
      subtitle="Sign in to manage products, inventory, orders, and business analytics."
    >
      {sessionExpired && (
        <div className="p-3 rounded-xl bg-[#E8A317]/15 border border-[#E8A317]/40 text-xs text-[#7A4A22] font-medium">
          Your previous demo session expired. Please sign in again to continue.
        </div>
      )}

      {error && (
        <div className="p-3 rounded-xl bg-[#D64545]/10 border border-[#D64545]/30 text-xs text-[#D64545]">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-medium text-[#1C1C1C] block mb-1">
            Email or Username *
          </label>
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder={DEMO_ADMIN_USER.email}
            className="w-full h-11 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
          />
        </div>

        <div>
          <label className="text-xs font-medium text-[#1C1C1C] block mb-1">Password *</label>
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (min 6 chars)"
              className="w-full h-11 pl-3.5 pr-10 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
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

        <div>
          <label className="text-xs font-medium text-[#1C1C1C] block mb-1">
            Preview Role (Demo RBAC)
          </label>
          <select
            value={roleId}
            onChange={(e) => setRoleId(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
          >
            {ADMIN_ROLES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 cursor-pointer text-[#1C1C1C]">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-[#EAEAEA] text-[#D2622A]"
            />
            <span>Remember me</span>
          </label>
          <Link
            to="/admin/forgot-password"
            className="font-medium text-[#D2622A] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full h-11 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
        >
          <Lock className="w-4 h-4" />
          <span>Sign In to Dashboard</span>
        </button>

        <button
          type="button"
          onClick={handleDemoFillAndLogin}
          className="w-full h-11 rounded-xl border border-[#EAEAEA] bg-[#FDF3EA] hover:bg-[#F6DCC6] text-[#1C1C1C] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
        >
          <Sparkles className="w-4 h-4 text-[#D2622A]" />
          <span>One-Click Demo Admin Login</span>
        </button>
      </form>
    </AdminAuthShell>
  );
}

export function AdminForgotPasswordPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid administrator email address.');
      return;
    }
    setError('');
    setSent(true);
    showToast('Demo password reset link generated', 'success');
  };

  return (
    <AdminAuthShell
      title="Forgot Admin Password"
      subtitle="Enter your administrator email to receive a reset link (frontend demo)."
    >
      {error && (
        <div className="p-3 rounded-xl bg-[#D64545]/10 border border-[#D64545]/30 text-xs text-[#D64545]">
          {error}
        </div>
      )}

      {sent ? (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#2E9E5B]/10 border border-[#2E9E5B]/30 flex items-start gap-2.5 text-xs text-[#2E9E5B]">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Reset instructions prepared for {email}. Proceed to set a new password.</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/admin/reset-password')}
            className="w-full h-11 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-semibold flex items-center justify-center gap-2"
          >
            <span>Continue to Reset Password</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-[#1C1C1C] block mb-1">
              Administrator Email *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={DEMO_ADMIN_USER.email}
              className="w-full h-11 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
            />
          </div>
          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-semibold"
          >
            Send Reset Link
          </button>
        </form>
      )}

      <p className="text-center text-xs text-[#7A4A22]">
        <Link to="/admin/login" className="text-[#D2622A] font-semibold hover:underline">
          ← Back to Admin Login
        </Link>
      </p>
    </AdminAuthShell>
  );
}

export function AdminResetPasswordPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [pass, setPass] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pass.length < 6) return setError('Password must be at least 6 characters.');
    if (pass !== confirm) return setError('Passwords do not match.');
    setError('');
    showToast('Admin password updated (demo). Please sign in.', 'success');
    navigate('/admin/login');
  };

  return (
    <AdminAuthShell
      title="Set New Admin Password"
      subtitle="Create a strong password for your administrator account."
    >
      {error && (
        <div className="p-3 rounded-xl bg-[#D64545]/10 border border-[#D64545]/30 text-xs text-[#D64545]">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-medium text-[#1C1C1C] block mb-1">New Password *</label>
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Min 6 characters"
            className="w-full h-11 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-[#1C1C1C] block mb-1">
            Confirm Password *
          </label>
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Re-enter password"
            className="w-full h-11 px-3.5 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] text-sm focus:outline-none focus:bg-white focus:border-[#D2622A]"
          />
        </div>
        <button
          type="submit"
          className="w-full h-11 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-semibold"
        >
          Update Password
        </button>
      </form>
    </AdminAuthShell>
  );
}
