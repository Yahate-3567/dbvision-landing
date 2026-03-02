/* styles/globals.css */
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-display: 'Cormorant Garamond';
  --font-body: 'DM Sans';
  --brand-orange: #f97316;
  --brand-orange-dark: #ea580c;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #0a0a0a;
  color: #f5f5f5;
  font-family: var(--font-body), sans-serif;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

/* Sélection personnalisée */
::selection {
  background-color: rgba(249, 115, 22, 0.3);
  color: #fff;
}

/* Scrollbar discrète */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: #0a0a0a; }
::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }

/* Utilitaires */
.font-display { font-family: var(--font-display), Georgia, serif; }

.gradient-text {
  background: linear-gradient(135deg, #f97316, #fb923c, #fde68a);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.glass {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
}

.orange-glow {
  box-shadow: 0 0 40px rgba(249, 115, 22, 0.25), 0 0 80px rgba(249, 115, 22, 0.1);
}

.section-divider {
  width: 60px;
  height: 2px;
  background: linear-gradient(90deg, #f97316, transparent);
  margin: 0 auto 2rem;
}

/* Animations délai */
.delay-100 { animation-delay: 100ms; }
.delay-200 { animation-delay: 200ms; }
.delay-300 { animation-delay: 300ms; }
.delay-400 { animation-delay: 400ms; }

/* Input styles */
.form-input {
  @apply w-full bg-dark-700 border border-white/10 rounded-lg px-4 py-3 text-white
    placeholder-white/30 focus:outline-none focus:border-brand-500 focus:ring-1
    focus:ring-brand-500/50 transition-all duration-200 font-body text-sm;
}

.form-input.error {
  @apply border-red-500/60 focus:border-red-500 focus:ring-red-500/30;
}

.btn-primary {
  @apply inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600
    text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200
    hover:scale-[1.02] active:scale-[0.98] orange-glow;
}

.btn-secondary {
  @apply inline-flex items-center justify-center gap-2 glass text-white font-medium
    px-8 py-4 rounded-lg transition-all duration-200 hover:bg-white/10;
}
