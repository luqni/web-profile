FROM nginx:alpine

# Nginx config (custom 404, gzip, cache headers)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Static assets
COPY index.html 404.html style.css script.js favicon.svg og-image.png /usr/share/nginx/html/
COPY fonts/ /usr/share/nginx/html/fonts/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
