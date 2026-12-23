import localFont from 'next/font/local'

export const poppins = localFont({
  src: [
    { path: './poppins-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './poppins-latin-400-italic.woff2', weight: '400', style: 'italic' },
    { path: './poppins-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './poppins-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: './poppins-latin-900-normal.woff2', weight: '900', style: 'normal' },
  ],
  variable: '--font-poppins',
})
