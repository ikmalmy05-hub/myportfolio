// Tailwind Play CDN configuration. No npm or CSS build step is required.
if (window.tailwind) {
    window.tailwind.config = {
        theme: {
            extend: {
                colors: {
                    canvas: '#0b0b0f', surface: '#141419', raised: '#1c1c25',
                    line: '#2c2c38', copy: '#f4f3f7', muted: '#b1afbf',
                    brand: '#2563eb', accent: '#60a5fa'
                },
                fontFamily: { sans: ['Poppins', 'Segoe UI', 'Arial', 'sans-serif'] }
            }
        }
    };
}
