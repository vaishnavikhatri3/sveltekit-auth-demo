<script>
  import { onMount } from 'svelte';

  let user = null;
  let loading = true;

  onMount(async () => {
    try {
      const res = await fetch('http://localhost:3001/api/auth/me', {
        credentials: 'include'
      });
      if (res.ok) {
        const data = await res.json();
        user = data.user;
      }
    } catch (e) {
      console.error('Not logged in');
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
  <title>Myself Vaishnavi</title>
</svelte:head>

<div class="landing">
  <nav class="nav">
    <div class="container nav-content">
      <a href="/" class="logo">Myself Vaishnavi</a>
      <div class="nav-links">
        {#if loading}
          <span class="loading">Loading...</span>
        {:else if user}
          <a href="/dashboard">Dashboard</a>
          <span class="user-name">Hi, {user.name}!</span>
          <button on:click={logout} class="btn-outline">Logout</button>
        {:else}
          <a href="/login" class="btn-outline">Login</a>
          <a href="/register" class="btn-primary">Get Started</a>
        {/if}
      </div>
    </div>
  </nav>

  <section class="hero">
    <div class="container">
      <div class="hero-content">
        <h1>Welcome to<br /><span class="gradient-text">Myself Vaishnavi</span></h1>
        <p class="subtitle">A personal space to showcase your journey, connect with others, and share your story with the world.</p>
        {#if !user}
          <div class="cta-buttons">
            <a href="/register" class="btn-primary">Get Started</a>
            <a href="/login" class="btn-outline">Sign In</a>
          </div>
        {/if}
      </div>
    </div>
  </section>

  <section class="features">
    <div class="container">
      <h2>What You Can Do</h2>
      <div class="feature-grid">
        <div class="feature-card">
          <div class="icon">✨</div>
          <h3>Share Your Story</h3>
          <p>Express yourself through your personal profile and share what makes you unique.</p>
        </div>
        <div class="feature-card">
          <div class="icon">🔐</div>
          <h3>Secure Auth</h3>
          <p>Your data is protected with industry-standard security. Login with email or Google.</p>
        </div>
        <div class="feature-card">
          <div class="icon">🚀</div>
          <h3>Fast & Simple</h3>
          <p>Built with modern technology for a smooth, responsive experience.</p>
        </div>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="container">
      <p>Made with ❤️ by Vaishnavi</p>
    </div>
  </footer>
</div>

<style>
  .landing {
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
    gap: 1rem;
  }

  .user-name {
    color: var(--text-muted);
  }

  .hero {
    flex: 1;
    display: flex;
    align-items: center;
    padding: 8rem 0 4rem;
    background: radial-gradient(ellipse at top, rgba(99, 102, 241, 0.15) 0%, transparent 50%);
  }

  .hero-content {
    max-width: 700px;
  }

  h1 {
    font-size: 4rem;
    font-weight: 800;
    line-height: 1.1;
    margin-bottom: 1.5rem;
  }

  .gradient-text {
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .subtitle {
    font-size: 1.25rem;
    color: var(--text-muted);
    line-height: 1.6;
    margin-bottom: 2rem;
  }

  .cta-buttons {
    display: flex;
    gap: 1rem;
  }

  .btn-primary, .btn-outline {
    padding: 0.875rem 1.75rem;
    border-radius: 0.5rem;
    font-weight: 600;
    transition: all 0.2s;
  }

  .btn-primary {
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    color: white;
    border: none;
  }

  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
  }

  .btn-outline {
    background: transparent;
    color: var(--text);
    border: 1px solid rgba(255,255,255,0.2);
  }

  .btn-outline:hover {
    border-color: var(--primary);
    color: var(--primary);
  }

  .features {
    padding: 4rem 0;
  }

  .features h2 {
    text-align: center;
    font-size: 2rem;
    margin-bottom: 3rem;
  }

  .feature-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
  }

  .feature-card {
    background: var(--surface);
    padding: 2rem;
    border-radius: 1rem;
    border: 1px solid rgba(255,255,255,0.05);
    transition: transform 0.2s, border-color 0.2s;
  }

  .feature-card:hover {
    transform: translateY(-4px);
    border-color: var(--primary);
  }

  .feature-card .icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  .feature-card h3 {
    font-size: 1.25rem;
    margin-bottom: 0.75rem;
  }

  .feature-card p {
    color: var(--text-muted);
    line-height: 1.6;
  }

  .footer {
    padding: 2rem 0;
    text-align: center;
    border-top: 1px solid rgba(255,255,255,0.05);
    color: var(--text-muted);
  }

  .loading {
    color: var(--text-muted);
  }

  @media (max-width: 768px) {
    h1 {
      font-size: 2.5rem;
    }
    
    .cta-buttons {
      flex-direction: column;
    }
    
    .btn-primary, .btn-outline {
      text-align: center;
    }
  }
</style>