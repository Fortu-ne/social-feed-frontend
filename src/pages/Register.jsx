import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Register() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    bio: "",
  });

  const [profileImg, setProfileImg] = useState(null);
  const [preview, setPreview] = useState(null);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setProfileImg(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = new FormData();
      payload.append("username", formData.username);
      payload.append("email", formData.email);
      payload.append("password", formData.password);
      payload.append("bio", formData.bio);

      if (profileImg) payload.append("profile", profileImg);

      await register(payload);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
  <div style={styles.container}>
    <div style={styles.card}>
      {error && <div style={styles.error}>{error}</div>}

      <h2 style={styles.title}>Create Account</h2>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="slide">
            <div style={styles.formGroup}>
              <label style={styles.label}>Username</label>
              <input
                name="username"
                style={styles.input}
                placeholder="Username"
                onChange={handleChange}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Email</label>
              <input
                name="email"
                style={styles.input}
                placeholder="Email"
                type="email"
                onChange={handleChange}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Password</label>
              <input
                name="password"
                style={styles.input}
                placeholder="Password"
                type="password"
                onChange={handleChange}
                minLength={8}
                required
              />
            </div>

            <button
              type="button"
              style={styles.button}
              onClick={() => setStep(2)}
            >
              Next →
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="slide">
            <div style={styles.formGroup}>
              <label style={styles.label}>Bio</label>
              <textarea
                name="bio"
                style={styles.input}
                placeholder="Bio (optional)"
                onChange={handleChange}
              />
            </div>

            <label style={styles.label}>Upload Profile Image</label>
            <input type="file" onChange={handleImage} />

            {preview && (
              <img
                src={preview}
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  marginTop: 10,
                }}
              />
            )}

            <button
              type="button"
              style={styles.button}
              onClick={() => setStep(1)}
            >
              ← Back
            </button>

            <button
              type="submit"
              style={styles.button}
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Account"}
            </button>
          </div>
        )}
      </form>
    </div>
  </div>
);


}




const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '40px',
    width: '100%',
    maxWidth: '400px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '30px',
    textAlign: 'center'
  },
  error: {
    backgroundColor: '#fee',
    color: '#c33',
    padding: '12px',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '14px'
  },
  formGroup: { marginBottom: '20px' },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '500',
    color: '#555',
    marginBottom: '8px'
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '14px',
    boxSizing: 'border-box'
  },
  button: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '10px'
  },
  switchText: {
    textAlign: 'center',
    marginTop: '20px',
    color: '#666',
    fontSize: '14px'
  },
  link: {
    color: '#667eea',
    fontWeight: '600',
    textDecoration: 'none'
  }
};

export default Register;