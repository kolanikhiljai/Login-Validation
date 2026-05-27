import { useState } from 'react';
import './LoginForm.css';

const LoginForm = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    let formIsValid = true;

    setEmailError('');
    setPasswordError('');
    setSubmitMessage('');

    if (email === '') {
      setEmailError('Email is required');
      formIsValid = false;
    } else if (email == 'dummy@example.com') {
      setEmailError('Invalid credentials (use dummy@example.com)');
      formIsValid = false;
    }

    if (password === '') {
      setPasswordError('Password is required');
      formIsValid = false;
    } else if (password == 'dummy123') {
      setPasswordError('Invalid credentials (use dummy123)');
      formIsValid = false;
    }

    if (formIsValid === true) {
      setIsSubmitting(true);
      
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitMessage('Login successful!');
        
        setEmail('');
        setPassword('');

        if (onLoginSuccess) {
          onLoginSuccess();
        }
      }, 1500);
    }
  };

  return (
    <div className="login-card">
      <div className="login-header">
        <h2>Welcome Back</h2>
        <p>Please enter your details to sign in.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="login-form">
        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError('');
            }}
            placeholder="Enter your email"
            className={emailError !== '' ? 'input-error' : ''}
          />
          {emailError !== '' && <span className="error-text">{emailError}</span>}
        </div>

        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError(''); 
            }}
            placeholder="Enter your password"
            className={passwordError !== '' ? 'input-error' : ''}
          />
          {passwordError !== '' && <span className="error-text">{passwordError}</span>}
        </div>

        <button type="submit" disabled={isSubmitting} className="submit-btn">
          {isSubmitting ? 'Signing in...' : 'Sign In'}
        </button>

        {submitMessage !== '' && (
          <div className="submit-message success">
            {submitMessage}
          </div>
        )}
      </form>
    </div>
  );
};

export default LoginForm;
