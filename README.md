# _**Authentication and authorization system - backend**_

Opus lab platform backend system using `Node.js`, `Nest.js`, `TypeScript` and `mongo db`.

**P.S: [docker](https://www.docker.com/) is required**

## _**installation**_

1. Clone the repo `git clone https://github.com/OPUS-Lab-ED-TECH/opus-platform-api.git`
2. Change your current directory to the repo dir: `cd opus-platform-api`
3. make a `.env` file having the `key=value` pairs shown below.
4. Run `docker compose up -d` to start the db.
5. Seed the db: `yarn run db:seed`
6. If not working with node as a container then install yarn: `np i -g yarn`
7. Install all the dependencies: `yarn install`
8. Run the system in a dev env: `yarn run dev`

To drop db collections run: `yarn run db:drop`

## _**used tools**_

1. [Node.js](https://nodejs.org/en/): Node.js® is a JavaScript runtime built on Chrome's V8 JavaScript engine.
2. [Nest.js](https://nestjs.com/): A progressive Node.js framework for building efficient, reliable and scalable server-side applications.
3. [TypeScript](https://www.typescriptlang.org/): TypeScript is JavaScript with syntax for types.
4. [Mongodb](https://www.mongodb.com/): MongoDB is a document database with the scalability and flexibility that you want with the querying and indexing that you need.
5. [SendGrid](https://sendgrid.com/): Deliver Exceptional Email Experiences.

## _**.env key=value pairs**_

```
PORT=3000
MONGODB_USER=admin
MONGODB_PASS=admin
MONGODB_URL='mongodb://admin:admin@localhost:27017'
MONGO_DB_NAME=opus
REDIS_PORT=6379
REDIS_HOST=localhost
JWT_SECRET="your jwt secret here"
JWT_ACCESS_EXPIRATION_MINUTES=30
JWT_REFRESH_EXPIRATION_DAYS=30
BASE_URL=http://localhost:3000
SENDGRID_KEY="your sendgrid api key here"
FROM_EMAIL="your email sender here"
VERIFY_EMAIL_EXPIRATION_MINUTES=10
BUCKET_NAME="your s3 bucket name here"
AWS_REGION="eu-central-1"
AWS_ACCESS_KEY_ID="aws access key id here"
AWS_SECRET_ACCESS_KEY="aws secret access key here"
VOUCHER_EXPIRATION_DAYS=2
```
