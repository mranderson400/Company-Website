# What image do you want to start building on?
FROM node:14-alpine

# Make a folder in your image where your app's source code can live
RUN mkdir -p /src/app
RUN npm install -g npm@9.6.5

# Tell your container where your app's source code will live
# WORKDIR /src/app

# What source code do you want to copy, and where to put it?
COPY . /src/app

# Going into client directory
WORKDIR /src/app/client

# Does your app have any dependencies that should be installed?
RUN npm install --force
RUN npm run build

# Going into server directory
WORKDIR /src/app/server
RUN npm install --force

# What port will the container talk to the outside world with once created?
EXPOSE 8000

# How do you start your app?
CMD [ "npm" ,"start" ]
