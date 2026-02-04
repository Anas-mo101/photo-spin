# Photo Spin

Photo Spin is a web application that allows users to upload photos and videos of products and generate an interactive 360-degree view. This 360-degree view can be embedded on any website using an iframe, providing an immersive product experience for customers.

## Features

*   **Product Management:** Create, update, and delete products.
*   **Category Management:** Organize products into categories.
*   **Image and Video Uploads:** Upload multiple images and videos for each product.
*   **360-Degree Viewer:** Generates an interactive 360-degree view of the product images.
*   **Embeddable Viewer:** Provides an iframe embed code for the 360-degree viewer.
*   **Image Reordering:** Easily reorder product images with a drag-and-drop interface.
*   **User Authentication:** Secure user registration and login system.
*   **Admin Dashboard:** Manage users and site settings.
*   **Real-time Notifications:** Real-time feedback on file uploads and processing.

## Technology Stack

### Backend

*   **Framework:** Express.js
*   **Database:** Prisma ORM (MySQL)
*   **Authentication:** JWT (JSON Web Tokens)
*   **File Uploads:** Multer
*   **Video Processing:** fluent-ffmpeg
*   **Real-time Communication:** Socket.IO
*   **Language:** TypeScript

### Frontend

*   **Framework:** React.js
*   **Styling:** Tailwind CSS, Tremor, Radix UI
*   **Routing:** React Router
*   **Drag and Drop:** dnd-kit
*   **360 Viewer:** Photo Sphere Viewer, Cloudimage 360 View
*   **File Uploads:** React Dropzone
*   **Language:** TypeScript

## Getting Started

### Prerequisites

*   Docker
*   Docker Compose

### Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/your-username/photo-spin.git
    cd photo-spin
    ```

2.  Create a `.env` file from the example:

    ```bash
    cp .env.example .env
    ```

3.  Configure the environment variables in the `.env` file. The variables are described below:

    ```
    # MYSQL
    MYSQL_ENGINE=mysql
    DB_HOST=localhost
    DB_USER=dbuser
    MYSQL_DATABASE=photospin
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
    DATABASE_URL=mysql://dbuser:038Jj14tO@mysql:3306/photospin
    DB_HOST=localhost
    DB_PASS=038Jj14tO
    DB_NAME=photospin
    JWT_SECRET=your_jwt_secret
    JWT_REFRESH_SECRET=your_jwt_refresh_secret

    # FRONTEND
    FRONTEND_PORT=80
    FRONTEND_SSL_PORT=443
    FRONTEND_SERVER_NAME=myapp.mydomain.com
    FRONTEND_URL=https://myapp.mydomain.com

    REACT_APP_BACKEND_URL="http://localhost:3000"
    ```

4.  Start the application using Docker Compose:

    ```bash
    docker-compose up -d --build
    ```

5.  On the first run, you will need to seed the database with initial data:

    ```bash
    docker-compose exec backend npx prisma db seed
    ```

### SSL Certificate (Optional)

To deploy with an SSL certificate, add your certificate files to the `ssl/certs` folder. Inside it, create `backend` and `frontend` folders, and each of them should contain the files `fullchain.pem` and `privkey.pem`, as in the structure below:

```
.
├── certs
│   ├── backend
│   │   ├── fullchain.pem
│   │   └── privkey.pem
│   └── frontend
│       ├── fullchain.pem
│       └── privkey.pem
└── www
```

You can use `certbot` to generate the certificate files. The frontend container is configured to handle the validation request from Certbot.

```bash
# For the backend
certbot certonly --cert-name backend --webroot --webroot-path ./ssl/www/ -d api.mydomain.com

# For the frontend
certbot certonly --cert-name frontend --webroot --webroot-path ./ssl/www/ -d myapp.mydomain.com
```