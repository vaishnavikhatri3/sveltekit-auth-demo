<script>
  import { onMount } from 'svelte';

  let user = null;
  let loading = true;
  let error = '';

  onMount(async () => {
    try {
      const res = await fetch('http://localhost:3001/api/auth/me', {
        credentials: 'include'
      });
      
      if (!res.ok) {
        window.location.href = '/login';
        return;
      }
      
      const data = await res.json();
      user = data.user;
    } catch (e) {
      error = 'Failed to load user data';
    }
    loading = false;
  });

  async function logout() {
    await fetch('http://localhost:3001/api/auth/logout', {
      method: 'POST',
      credentials: 'include'
    });
    window.location.href = '/';
  }
</script>

<svelte:head>
  <title>Dashboard - Myself Vaishnavi</title>
</svelte:head>

<div class="dashboard">
  <nav class="nav">
    <div class="container nav-content">
      <a href="/" class="logo">Myself Vaishnavi</a>
      <div class="nav-links">
        <a href="/">Home</a>
        {#if user}
          <button on:click={logout} class="btn-outline">Logout</button>
        {/if}
      </div>
    </div>
  </nav>

  <main class="main">
    <div class="container">
      {#if loading}
        <div class="loading-state">
          <div class="spinner"></div>
          <p>Loading...</p>
        </div>
      {:else if error}
        <div class="error-state">
          <p>{error}</p>
        </div>
      {:else if user}
        <div class="dashboard-content">
          <div class="welcome-section">
            <h1>Hello, <span class="gradient-text">{user.name}!</span></h1>
            <p class="welcome-text">Welcome to your personal dashboard. You're successfully logged in!</p>
          </div>

          <div class="profile-card">
            <div class="profile-header">
              <div class="avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div class="profile-info">
                <h2>{user.name}</h2>
                <p>{user.email}</p>
              </div>
            </div>
            <div class="profile-stats">
              <div class="stat">
                <span class="stat-value">✓</span>
                <span class="stat-label">Email Verified</span>
              </div>
              <div class="stat">
                <span class="stat-value">🔐</span>
                <span class="stat-label">Secure Session</span>
              </div>
              <div class="stat">
                <span class="stat-value">🚀</span>
                <span class="stat-label">Active</span>
              </div>
            </div>
          </div>

          <div class="action-cards">
            <div class="action-card">
              <div class="action-icon">📝</div>
              <h3>Profile Settings</h3>
              <p>Manage your personal information and preferences.</p>
              <button class="action-btn">Coming Soon</button>
            </div>
            <div class="action-card">
              <div class="action-icon">🔔</div>
              <h3>Notifications</h3>
              <p>Stay updated with your latest activity and updates.</p>
              <button class="action-btn">Coming Soon</button>
            </div>
            <div class="action-card">
              <div class="action-icon">🔒</div>
              <h3>Security</h3>
              <p>Manage your password and security settings.</p>
              <button class="action-btn">Coming Soon</button>
            </div>
          </div>
        </div>
      {/if}
    </div>
  </main>
</div>

<style>
  .dashboard {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .nav {
    padding: 1rem 0;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: rgba(15, 23, 42, 0.9);
    backdrop-filter: blur(10px);
    z-index: 100;
    border-bottom: 1px solid rgba(255,255,255,0.1);
  }

  .nav-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .logo {
    font-size: 1.5rem;
    font-weight: 700;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }

  .nav-links a {
    color: var(--text);
  }

  .btn-outline {
    padding: 0.5rem 1rem;
    background: transparent;
    color: var(--text);
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 0.5rem;
    font-weight: 500;
    transition: all 0.2s;
  }

  .btn-outline:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .main {
    flex: 1;
    padding: 6rem 0 2rem;
  }

  .loading-state, .error-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 50vh;
    color: var(--text-muted);
  }

  .spinner {
    width: 40px;
    height: 40px;
    border: 3px solid rgba(255,255,255,0.1);
    border-top-color: var(--primary);
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-bottom: 1rem;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .welcome-section {
    text-align: center;
    margin-bottom: 3rem;
  }

  h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .gradient-text {
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .welcome-text {
    color: var(--text-muted);
    font-size: 1.1rem;
  }

  .profile-card {
    background: var(--surface);
    border-radius: 1rem;
    padding: 2rem;
    margin-bottom: 2rem;
    border: 1px solid rgba(255,255,255,0.05);
  }

  .profile-header {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    margin-bottom: 2rem;
  }

  .avatar {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    font-weight: 700;
    color: white;
  }

  .profile-info h2 {
    font-size: 1.5rem;
    margin-bottom: 0.25rem;
  }

  .profile-info p {
    color: var(--text-muted);
  }

  .profile-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }

  .stat {
    text-align: center;
    padding: 1rem;
    background: var(--background);
    border-radius: 0.75rem;
  }

  .stat-value {
    display: block;
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
  }

  .stat-label {
    font-size: 0.875rem;
    color: var(--text-muted);
  }

  .action-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
  }

  .action-card {
    background: var(--surface);
    border-radius: 1rem;
    padding: 1.5rem;
    border: 1px solid rgba(255,255,255,0.05);
    transition: border-color 0.2s, transform 0.2s;
  }

  .action-card:hover {
    border-color: var(--primary);
    transform: translateY(-4px);
  }

  .action-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  .action-card h3 {
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
  }

  .action-card p {
    color: var(--text-muted);
    font-size: 0.9rem;
    margin-bottom: 1rem;
  }

  .action-btn {
    padding: 0.5rem 1rem;
    background: rgba(99, 102, 241, 0.1);
    color: var(--primary);
    border: none;
    border-radius: 0.5rem;
    font-weight: 500;
    font-size: 0.875rem;
    cursor: not-allowed;
    opacity: 0.7;
  }

  @media (max-width: 768px) {
    h1 {
      font-size: 2rem;
    }

    .profile-stats {
      grid-template-columns: 1fr;
    }
  }
</style>