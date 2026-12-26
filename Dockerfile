FROM nginx:alpine

# Nginx config (custom 404, gzip, cache headers)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Static assets (termasuk SEO/GEO & halaman Private AI)
COPY index.html private-ai.html 404.html style.css script.js favicon.svg og-image.png robots.txt sitemap.xml llms.txt cv_knowledge_base.md /usr/share/nginx/html/
COPY fonts/ /usr/share/nginx/html/fonts/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
