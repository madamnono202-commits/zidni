/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
  	extend: {
  		fontFamily: {
  			cairo: ['Cairo', 'sans-serif'],
  			inter: ['Inter', 'sans-serif'],
  		},
  		colors: {
  			navy: {
  				deep: '#0F2B5B',
  				mid: '#1A3F7A',
  				light: '#2B5BAD',
  				tint: '#E8EEF7',
  			},
  			gold: {
  				core: '#C9920A',
  				bright: '#F59E0B',
  				tint: '#FEF3C7',
  				dark: '#92400E',
  			},
  			ink: {
  				dark: '#1A1A2E',
  				mid: '#374151',
  				muted: '#6B7280',
  				light: '#9CA3AF',
  			},
  			surface: '#F8F9FA',
  			border: '#D1D5DB',
  			'border-light': '#F3F4F6',
  			cod: {
  				green: '#059669',
  				'green-tint': '#D1FAE5',
  				'green-dark': '#065F46',
  			},
  			alert: {
  				red: '#EF4444',
  				'sale-red': '#DC2626',
  				'red-tint': '#FEE2E2',
  				amber: '#F59E0B',
  			},
  		},
  		borderRadius: {
  			lg: '12px',
  			md: '8px',
  			sm: '4px',
  			xl: '16px',
  		},
  		spacing: {
  			'xs': '4px',
  			'sm-space': '8px',
  			'md-space': '12px',
  			'lg-space': '16px',
  			'xl-space': '24px',
  			'2xl-space': '32px',
  			'3xl-space': '48px',
  			'4xl-space': '64px',
  			'5xl-space': '96px',
  		},
  		keyframes: {
  			fadeIn: {
  				'0%': { opacity: '0' },
  				'100%': { opacity: '1' },
  			},
  			slideUp: {
  				'0%': { transform: 'translateY(20px)', opacity: '0' },
  				'100%': { transform: 'translateY(0)', opacity: '1' },
  			},
  			pulse: {
  				'0%, 100%': { opacity: '0.4' },
  				'50%': { opacity: '1' },
  			},
  			bounce: {
  				'0%, 100%': { transform: 'scale(1)' },
  				'50%': { transform: 'scale(1.08)' },
  			},
  		},
  		animation: {
  			'fade-in': 'fadeIn 300ms ease-out',
  			'slide-up': 'slideUp 250ms ease-out',
  			'skeleton-pulse': 'pulse 1200ms ease-in-out infinite',
  			'chatbot-bounce': 'bounce 400ms ease',
  		},
  	}
  },
  plugins: [import("tailwindcss-animate")],
}

