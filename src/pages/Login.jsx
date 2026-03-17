 
/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { Eye, EyeOff, User, Lock, Mail, Phone, Calendar, MapPin, FileText } from 'lucide-react';
import './Login.css';
import { useNavigate } from "react-router-dom";



const guestNamePrefixes = ['anonymous_', 'anonymous', 'anon_', 'anon', 'Guest', 'guest_', 'guest', 'g_user', 'guest'];
const randomChar = () => {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  return chars.charAt(Math.floor(Math.random() * chars.length));
};


const generateGuestUsername = () => {
  const prefix = guestNamePrefixes[Math.floor(Math.random() * guestNamePrefixes.length)];
  let suffix;
  if (prefix.match(/[A-Za-z_]$/)) {
    suffix = (Math.floor(Math.random() * 99) + 1).toString().padStart(2, '0');
  } else if (prefix.match(/^\D+$/)) {
    suffix = randomChar();
  } else {
    suffix = (Math.floor(Math.random() * 99) + 1).toString().padStart(2, '0');
  }
  return prefix + suffix;
};

const Login = () => {
  const [currentView, setCurrentView] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showGuestPassword, setShowGuestPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const [registerStep, setRegisterStep] = useState(1);
  const [guestCredentials, setGuestCredentials] = useState(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showPasswordChangeForm, setShowPasswordChangeForm] = useState(false);
  const [guestPasswordChanged, setGuestPasswordChanged] = useState(false);

  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  });

  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    phone: '',
    dob: '',
    address: '',
    extra1: '',
    extra2: '',
    profilePhoto: null, // file object
    username: '',
    password: '',
    confirmPassword: ''
  });

  const [guestData, setGuestData] = useState({
    username: '',
    password: ''
  });

  const [passwordChangeData, setPasswordChangeData] = useState({
    newPassword: '',
    confirmNewPassword: ''
  });

  // Backend base URL
  const API_BASE = "http://localhost:3001/api";

  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    });
    const data = await res.json();

    if (res.ok) {
      setSuccessMessage(`Login successful! Welcome, ${data.user.username || data.user.name}`);
      setShowSuccessMessage(true);

      // redirect after short delay
      setTimeout(() => {
        if (data.userType === "anonymous") {
          // 👇 pass username into state
          navigate("/anonymous", { 
            state: { guestCredentials: { username: data.user.username || "AnonymousUser" } } 
          });
        } else {
          navigate("/find", { 
            state: { userDetails: data.user }  // 👈 pass normal user data
          });
        }
      }, 1500);
    } else {
      alert(data.error || "Login failed");
    }
  } catch (error) {
    alert("Network error. Please try again.");
    console.error(error);
  }
};


  // Register handlers
  const handleRegisterStep1 = (e) => {
    e.preventDefault();
    setRegisterStep(2);
  };

  const handleRegisterStep2 = async (e) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    // Prepare FormData to handle file upload if profilePhoto is a file
    const formData = new FormData();
    formData.append('name', registerData.name);
    formData.append('email', registerData.email);
    formData.append('phone', registerData.phone);
    formData.append('dob', registerData.dob);
    formData.append('address', registerData.address);
    formData.append('extra1', registerData.extra1);
    formData.append('extra2', registerData.extra2);
    formData.append('username', registerData.username);
    formData.append('password', registerData.password);
    if (registerData.profilePhoto) {
      formData.append('profilePhoto', registerData.profilePhoto);
    }

    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        body: formData // sending as multipart/form-data
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Registration failed");
        return;
      }
      setSuccessMessage('Registration successful! Redirecting to login...');
      setShowSuccessMessage(true);
      setTimeout(() => {
        setShowSuccessMessage(false);
        setCurrentView('login');
        setRegisterStep(1);
        setRegisterData({
          name: '', email: '', phone: '', dob: '', address: '', extra1: '', extra2: '', profilePhoto: null,
          username: '', password: '', confirmPassword: ''
        });
        resetPasswordStates();
      }, 2000);
    } catch (error) {
      alert("Could not complete registration. Network error.");
      console.error(error);
    }
  };

  // Generate guest and save to backend
  const generateGuestCredentials = async () => {
    const randomUsername = generateGuestUsername();
    const randomPassword = Math.random().toString(36).substr(2, 8);
    const credentials = {
      username: randomUsername,
      password: randomPassword
    };

    try {
      const res = await fetch(`${API_BASE}/anonymous`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      if (!res.ok) {
        console.error("Failed to save anonymous user");
      }
    } catch (error) {
      console.error("Error saving anonymous user", error);
    }

    setGuestCredentials(credentials);
    setGuestData(credentials);
    setGuestPasswordChanged(false);
    return credentials;
  };

  const handleContinueAsGuest = () => {
    generateGuestCredentials();
    setCurrentView('guest');
  };

  
const handlePasswordChangeSubmit = async (e) => {
  e.preventDefault();
  if (passwordChangeData.newPassword !== passwordChangeData.confirmNewPassword) {
    alert('Passwords do not match!');
    return;
  }

  const updatedCredentials = {
    ...guestCredentials,
    password: passwordChangeData.newPassword,
  };
  setGuestCredentials(updatedCredentials);
  setGuestData(updatedCredentials);

  // ✅ Show confirmation screen
  setGuestPasswordChanged(true);

  // ✅ Keep the form container visible so confirmation replaces it
  setPasswordChangeData({ newPassword: '', confirmNewPassword: '' });
  resetPasswordStates();
};

const handleContinueAfterGuestPasswordChange = async () => {
  try {
    // send to the SAME endpoint you already wrote in backend
    await fetch("http://localhost:3001/api/anonymous", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(guestCredentials), // 👈 includes updated password
    });

    setSuccessMessage("Password updated successfully! Redirecting...");
    setShowSuccessMessage(true);

    setTimeout(() => {
      setShowSuccessMessage(false);
      setCurrentView("login");
      setGuestCredentials(null);
      setGuestData({ username: "", password: "" });
      setShowPasswordChangeForm(false);
      setGuestPasswordChanged(false);
      resetPasswordStates();
    }, 2000);
  } catch (err) {
    console.error("Failed to save updated guest password", err);
    alert("Could not update password. Try again.");
  }
};



  const handleSuccessOk = () => {
    setShowSuccessMessage(false);
    if (currentView === 'guest' || successMessage.includes('Password changed')) {
      setCurrentView('login');
      setGuestCredentials(null);
      setGuestData({ username: '', password: '' });
      setShowPasswordChangeForm(false);
      setPasswordChangeData({ newPassword: '', confirmNewPassword: '' });
      resetPasswordStates();
    }
  };

  const resetPasswordStates = () => {
    setShowPassword(false);
    setShowConfirmPassword(false);
    setShowGuestPassword(false);
    setShowNewPassword(false);
    setShowConfirmNewPassword(false);
  };

  const switchView = (view) => {
    setCurrentView(view);
    setRegisterStep(1);
    setShowPasswordChangeForm(false);
    resetPasswordStates();
    setGuestPasswordChanged(false);
  };

  return (
    <div className="login-container">
      {showSuccessMessage && (
        <div className="success-overlay">
          <div className="success-modal">
            <div className="success-icon">✓</div>
            <p>{successMessage}</p>
            <button onClick={handleSuccessOk} className="ok-button">OK</button>
          </div>
        </div>
      )}

      <div className={`login-card ${currentView}`}>
        <div className="header-image">
          <div className="logo-placeholder">
            <User size={48} />
          </div>
          <h1 className="app-title">Welcome</h1>
        </div>

        {/* Login Form */}
        {currentView === 'login' && (
          <div className="form-section active">
            <h2>Sign In</h2>
            <form onSubmit={handleLogin}>
              <div className="input-group">
                <User className="input-icon" size={20} />
                <input
                  type="text"
                  placeholder="Username"
                  value={loginData.username}
                  onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                  autoComplete="off"
                  required
                />
              </div>

              <div className="input-group">
                <Lock className="input-icon" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  autoComplete="off"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <button type="submit" className="primary-button">Sign In</button>
            </form>

            <div className="form-footer">
              <button onClick={() => switchView('register')} className="link-button">Create Account</button>
              <button onClick={handleContinueAsGuest} className="link-button">Continue as Guest</button>
            </div>
          </div>
        )}

        {/* Register Form Step 1 */}
        {currentView === 'register' && registerStep === 1 && (
          <div className="form-section active">
            <h2>Create Account - Step 1</h2>
            <form onSubmit={handleRegisterStep1}>
              <div className="input-group">
                <User className="input-icon" size={20} />
                <input
                  type="text"
                  placeholder="Full Name"
                  value={registerData.name}
                  onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                  autoComplete="off"
                  required
                />
              </div>

              <div className="input-group">
                <Mail className="input-icon" size={20} />
                <input
                  type="email"
                  placeholder="Email"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                  autoComplete="off"
                  required
                />
              </div>

              <div className="input-group">
                <Phone className="input-icon" size={20} />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={registerData.phone}
                  onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                  autoComplete="off"
                  required
                />
              </div>

              <div className="input-group">
                <Calendar className="input-icon" size={20} />
                <input
                  type="date"
                  placeholder="Date of Birth"
                  value={registerData.dob}
                  onChange={(e) => setRegisterData({ ...registerData, dob: e.target.value })}
                  autoComplete="off"
                  required
                />
              </div>

              <div className="input-group">
                <MapPin className="input-icon" size={20} />
                <input
                  type="text"
                  placeholder="Address (Optional)"
                  value={registerData.address}
                  onChange={(e) => setRegisterData({ ...registerData, address: e.target.value })}
                  autoComplete="off"
                />
              </div>

              <div className="input-group">
                <FileText className="input-icon" size={20} />
                <input
                  type="text"
                  placeholder="Extra Detail 1"
                  value={registerData.extra1}
                  onChange={(e) => setRegisterData({ ...registerData, extra1: e.target.value })}
                  autoComplete="off"
                />
              </div>

              <div className="input-group">
                <FileText className="input-icon" size={20} />
                <input
                  type="text"
                  placeholder="Extra Detail 2"
                  value={registerData.extra2}
                  onChange={(e) => setRegisterData({ ...registerData, extra2: e.target.value })}
                  autoComplete="off"
                />
              </div>

              {/* Profile photo optional input */}
              <div className="input-group">
                <label htmlFor="profilePhoto">Profile Photo (Optional):</label>
                <input
                  type="file"
                  id="profilePhoto"
                  accept="image/*"
                  onChange={(e) => setRegisterData({ ...registerData, profilePhoto: e.target.files[0] })}
                />
              </div>

              <button type="submit" className="primary-button">Next Step</button>
            </form>

            <div className="form-footer">
              <button onClick={() => switchView('login')} className="link-button">Back to Login</button>
            </div>
          </div>
        )}

        {/* Register Form Step 2 */}
        {currentView === 'register' && registerStep === 2 && (
          <div className="form-section active">
            <h2>Create Account - Step 2</h2>
            <form onSubmit={handleRegisterStep2}>
              <div className="input-group">
                <User className="input-icon" size={20} />
                <input
                  type="text"
                  placeholder="Username"
                  value={registerData.username}
                  onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                  autoComplete="off"
                  required
                />
              </div>

              <div className="input-group">
                <Lock className="input-icon" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={registerData.password}
                  onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  autoComplete="off"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <div className="input-group">
                <Lock className="input-icon" size={20} />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm Password"
                  value={registerData.confirmPassword}
                  onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                  autoComplete="off"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <button type="submit" className="primary-button">Create Account</button>
            </form>

            <div className="form-footer">
              <button onClick={() => setRegisterStep(1)} className="link-button">Previous Step</button>
              <button onClick={() => switchView('login')} className="link-button">Back to Login</button>
            </div>
          </div>
        )}

{/* Guest Form */}



{/* Guest Form */}
{currentView === 'guest' && guestCredentials && !showPasswordChangeForm && !guestPasswordChanged && (
  <div className="form-section active">
    <h2>Guest Access</h2>
    <div className="guest-credentials">
      <p className="guest-info">Your temporary credentials have been generated:</p>

      <div className="input-group readonly">
        <User className="input-icon" size={20} />
        <input type="text" value={guestCredentials.username} readOnly />
      </div>

      <div className="input-group readonly">
        <Lock className="input-icon" size={20} />
        <input
          type={showGuestPassword ? 'text' : 'password'}
          value={guestCredentials.password}
          readOnly
        />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setShowGuestPassword(!showGuestPassword)}
        >
          {showGuestPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      <div className="guest-buttons">
        {/* Change password */}
        <button
          onClick={() => setShowPasswordChangeForm(true)}
          className="secondary-button"
        >
          Change Password
        </button>
<button
  onClick={() => {
    setSuccessMessage("Guest access successful! Redirecting to login...");
    setShowSuccessMessage(true);

    // Reset guest state (just like after password change / register)
    setGuestCredentials(null);
    setGuestData({ username: '', password: '' });
    setShowPasswordChangeForm(false);
    setGuestPasswordChanged(false);

    // Automatically redirect after 2s
    setTimeout(() => {
      setShowSuccessMessage(false);
      setCurrentView('login');
    }, 2000);
  }}
  className="primary-button"
>
  Continue
</button>


      </div>
    </div>

    <div className="form-footer">
      <button onClick={() => switchView('login')} className="link-button">Back to Login</button>
    </div>
  </div>
)}




{/* Password Change Form */}
{currentView === 'guest' && showPasswordChangeForm && (
  <div className="form-section active">
    <h2>Change Password</h2>

    {/* If password already changed, show confirmation screen */}
    {guestPasswordChanged ? (
      <div className="guest-credentials">
        <p className="guest-info">Your password has been updated:</p>

        <div className="input-group readonly crt-box">
          <User className="input-icon" size={20} />
          <input type="text" value={guestCredentials.username} readOnly />
        </div>

        <div className="input-group readonly crt-box">
          <Lock className="input-icon" size={20} />
          <input
            type={showGuestPassword ? 'text' : 'password'}
            value={guestCredentials.password}
            readOnly
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowGuestPassword(!showGuestPassword)}
          >
            {showGuestPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

       <button 
  className="primary-button" 
  onClick={handleContinueAfterGuestPasswordChange}
>
  Continueea
</button>

      </div>
    ) : (
      // Original password change form
      <div className="guest-credentials">
        <p className="guest-info">Enter your new password for: {guestCredentials.username}</p>

        <form onSubmit={handlePasswordChangeSubmit}>
          <div className="input-group">
            <Lock className="input-icon" size={20} />
            <input
              type={showNewPassword ? "text" : "password"}
              placeholder="New Password"
              value={passwordChangeData.newPassword}
              onChange={(e) =>
                setPasswordChangeData({ ...passwordChangeData, newPassword: e.target.value })
              }
              autoComplete="off"
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowNewPassword(!showNewPassword)}
            >
              {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="input-group">
            <Lock className="input-icon" size={20} />
            <input
              type={showConfirmNewPassword ? "text" : "password"}
              placeholder="Confirm New Password"
              value={passwordChangeData.confirmNewPassword}
              onChange={(e) =>
                setPasswordChangeData({ ...passwordChangeData, confirmNewPassword: e.target.value })
              }
              autoComplete="off"
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
            >
              {showConfirmNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button type="submit" className="primary-button">Update Password</button>
        </form>
      </div>
    )}

    <div className="form-footer">
      {!guestPasswordChanged && (
        <button onClick={() => setShowPasswordChangeForm(false)} className="link-button">
          Cancel
        </button>
      )}
      <button onClick={() => switchView("login")} className="link-button">
        Back to Login
      </button>
    </div>
  </div>
)}

      </div>
    </div>
  );
};

export default Login;
