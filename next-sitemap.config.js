// next-sitemap.config.js
/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://gongkao.me',
    generateRobotsTxt: true,
    exclude: ['/admin/*', '/secret-page'],
    robotsTxtOptions: {
        policies: [
            {
                userAgent: '*',
                allow: '/',
                disallow: '/admin/',
            },
        ],
    },
}
