# Face Recognition App Frontend

This is the **React frontend** for the Face Recognition API project. It allows users to:
- Register students (with profile images)
- Process images for face recognition (via file upload or URL)
- View attendance records
- View student data

## Features

- Modern, responsive UI (Material-UI)
- Animated and user-friendly forms
- Image preview and upload support
- Connects to Django and Node.js backends
- Works with MongoDB Atlas (for Node backend)

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- npm

### Installation

```sh
git clone https://github.com/Deveshshrivas/faceapi-frontend.git
cd faceapi-frontend
npm install
```

### Development

Start the app (with proxy to local backends):

```sh
npm start
```

- React app runs on [http://localhost:3001](http://localhost:3001) (or next available port).
- Proxy setup forwards `/api` to Django backend (`localhost:8000`) and `/Registration` to Node backend (`localhost:3000`).

### Production Build

```sh
npm run build
```

Deploy the `build/` folder to your preferred static hosting (Azure Static Web Apps, Vercel, Netlify, etc).

## Configuration

- Update API URLs in your frontend code for production deployments.
- Remove or ignore `src/setupProxy.js` in production.

## Folder Structure

```
faceapi-frontend/
  ├── public/
  ├── src/
  │   ├── components/
  │   ├── pages/
  │   ├── App.js
  │   ├── index.js
  │   └── setupProxy.js
  ├── package.json
  └── README.md
```

## License

MIT

---

**Backend Repos:**
- [Django API](#) (add link)
- [Node API](#) (add link)