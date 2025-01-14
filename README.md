
### Run using docker and docker-compose

To run seed

```bash
docker compose exec backend npx prisma db seed
```

To run SPIN using docker you must perform the following steps:

```bash
cp .env.example .env
```

Now it will be necessary to configure the .env using its information, the variables are the same as those mentioned in the deployment using ubuntu, with the exception of mysql settings that were not in the .env. 

```bash
# MYSQL
MYSQL_ENGINE=mysql
DB_HOST=localhost
DB_USER=dbuser
MYSQL_DATABASE=tanyajespin
MYSQL_PORT=3306
TZ=Malaysia/Asia

# BACKEND
BACKEND_SERVER_NAME=api.mydomain.com
BACKEND_URL=https://api.mydomain.com
PROXY_PORT=443

NODE_ENV=DEVELOPMENT
FRONTEND_URL=http://localhost:3000
PORT=3000
BACKEND_PORT=3000
DATABASE_URL=mysql://dbuser:038Jj14tO@mysql:3306/tanyajespin
DB_HOST=localhost
DB_PASS=038Jj14tO
DB_NAME=tanyajespin
JWT_SECRET=harrypotterisgay
JWT_REFRESH_SECRET=harrypotterisnotgay 

# FRONTEND
FRONTEND_PORT=80
FRONTEND_SSL_PORT=443
FRONTEND_SERVER_NAME=myapp.mydomain.com
FRONTEND_URL=https://myapp.mydomain.com

REACT_APP_BACKEND_URL="http://localhost:3000"
```

start using the following command:

```bash
docker-compose up -d --build
```

On the `first` run it will be necessary to seed the database tables using the following command:

```bash
docker-compose exec backend npx prisma db seed
```

#### SSL Certificate

To deploy the ssl certificate, add it to the `ssl/certs` folder. Inside it there should be a `backend` and a `frontend` folder, and each of them should contain the files `fullchain.pem` and `privkey.pem`, as in the structure below:

```bash
.
├── certs
│   ├── backend
│   │   ├── fullchain.pem
│   │   └── privkey.pem
│   └── frontend
│       ├── fullchain.pem
│       └── privkey.pem
└── www
```

To generate the certificate files use `certbot` which can be installed using snap, I used the following command:

Note: The frontend container that runs nginx is already prepared to receive the request made by certboot to validate the certificate.

```bash
# BACKEND
certbot certonly --cert-name backend --webroot --webroot-path ./ssl/www/ -d api.mydomain.com

# FRONTEND
certbot certonly --cert-name frontend --webroot --webroot-path ./ssl/www/ -d myapp.mydomain.com
```