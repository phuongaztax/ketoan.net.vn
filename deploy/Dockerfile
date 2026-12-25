FROM php:8.3-apache
RUN a2enmod rewrite headers remoteip expires deflate && a2dismod -f status
COPY apache.conf /etc/apache2/conf-enabled/ketoannet.conf
COPY php.ini /usr/local/etc/php/conf.d/ketoannet.ini
