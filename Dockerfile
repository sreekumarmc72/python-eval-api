FROM node:20

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

# Install Python 3
RUN apt-get update && apt-get install -y python3

ENV PYTHON_COMMAND=python3

COPY ./src ./src

EXPOSE 3000

CMD ["node", "src/app.js"]
