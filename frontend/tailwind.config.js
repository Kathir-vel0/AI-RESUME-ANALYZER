/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // SaaS Cinematic Mappings
        "saas-bg": "var(--bg-main)",
        "saas-card": "var(--bg-card)",
        "saas-text": "var(--text-main)",
        "saas-muted": "var(--text-muted)",
        "saas-border": "var(--border-main)",
        "saas-glow": "var(--border-glow)",
        "saas-accent": "var(--cyan-accent)",
        "saas-accent-blue": "var(--blue-accent)",
        "saas-accent-purple": "var(--purple-accent)",
        "saas-input": "var(--bg-input)",
        
        // Backward compatibility / convenience
        "theme-bg": "var(--bg-main)",
        "theme-text": "var(--text-main)",
        "theme-secondary": "var(--text-muted)",
        "theme-border": "var(--border-main)",
        "theme-accent": "var(--cyan-accent)",
      },
      boxShadow: {
        'saas': 'var(--shadow-main)',
        'glow': '0 0 20px rgba(0, 242, 255, 0.15)',
        'glow-lg': '0 0 40px rgba(0, 242, 255, 0.25)',
      },
      backgroundImage: {
        'saas-gradient': 'linear-gradient(135deg, var(--cyan-accent), var(--blue-accent))',
        'saas-gradient-hover': 'linear-gradient(135deg, var(--blue-accent), var(--cyan-accent))',
      },
      borderRadius: {
        'saas': '2.5rem',
      }
    },
  },
  plugins: [],
}