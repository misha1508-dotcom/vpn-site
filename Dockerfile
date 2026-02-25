FROM nginx:alpine

COPY . /usr/share/nginx/html/vpn/

EXPOSE 80
