# Mission 1 - Turners Car Classification

Turners Car Classification is a full-stack image classification app for identifying vehicle types from either an uploaded image or an image URL. The frontend is built with React and Vite, and the backend exposes a small Express API that sends images to Azure Custom Vision and can save confirmation results to MySQL.

## What It Does

- Classifies vehicle images from a local upload or a public image URL.
- Shows the predicted vehicle type and confidence score.
- Flags low-confidence results so the user can confirm or correct them.
- Sends confirmation data to a backend API for optional database storage.

## Project Structure

- `turners-car-classification/` - React frontend
- `Backend/` - Express API server

## Prerequisites

Before running the project, make sure you have:

- Node.js installed
- An Azure Custom Vision prediction endpoint and key
- A MySQL database if you want confirmation data to be saved

## Setup

Install dependencies in both parts of the project:

```bash
cd turners-car-classification
npm install

cd ../Backend
npm install
```

Create a `Backend/.env` file with the required environment variables:

```env
AZURE_PREDICTION_ENDPOINT=your_azure_prediction_endpoint
AZURE_PREDICTION_KEY=your_azure_prediction_key
MYSQL_HOST=your_mysql_host
MYSQL_USER=your_mysql_user
MYSQL_PASSWORD=your_mysql_password
MYSQL_DATABASE=your_mysql_database
PORT=3000
```

If the MySQL values are not set, the app still runs, but confirmation saves will be skipped.

## Run The App

Start the backend first, then the frontend:

```bash
cd Backend
npm run dev
```

```bash
cd turners-car-classification
npm run dev
```

The frontend runs on Vite and proxies `/api` requests to `http://localhost:3000`, so the backend should be available before you try to classify an image.

## Available Scripts

### Frontend

Run inside `turners-car-classification/`:

- `npm run dev` - start the Vite development server
- `npm run build` - create a production build
- `npm run lint` - run ESLint
- `npm run preview` - preview the production build locally

### Backend

Run inside `Backend/`:

- `npm run dev` - start the API with nodemon
- `npm start` - start the API with Node.js

## API Overview

The backend exposes these routes:

- `GET /api/health` - health check
- `POST /api/predict` - classify an uploaded image
- `POST /api/predict-url` - classify an image from a URL
- `POST /api/confirm` - store confirmation data in MySQL when configured

## Notes

- Uploaded images must be under 4 MB.
- URL-based images are validated before classification.
- Low-confidence predictions are treated separately so the user can confirm the result.

## Troubleshooting

- If predictions fail, check that the Azure endpoint and key are set correctly in `Backend/.env`.
- If confirmation saving fails, check the MySQL connection details.
- If the frontend cannot reach the API, make sure the backend is running on port `3000`.

## Additional Resources

- [Azure Computer Vision documentation](https://docs.microsoft.com/en-us/azure/cognitive-services/computer-vision/)
- [Azure Custom Vision documentation](https://learn.microsoft.com/en-us/azure/cognitive-services/custom-vision-service/)
- [AI Image Recognition overview](https://cloud.google.com/vision#section-8)
- [AWS Rekognition overview](https://www.youtube.com/watch?v=SZa2HfR-9Xc)
