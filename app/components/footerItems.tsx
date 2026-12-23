import { CV_URL } from './links';

export const footerItems = {
    '/about': {
        name: 'About',
        newTab: false
    },
    'https://www.linkedin.com/in/emwillis/': {
        name: 'LinkedIn',
        newTab: true
    },
    [CV_URL]: {
        name: 'CV',
        newTab: true
    },
    'mailto:willisjemily@gmail.com': {
        name: 'Email',
        newTab: false
    }
}