# Express Server & React Form

## Structure du projet
- `server/server.js` : Serveur Express avec les routes `GET /api/hello` et `POST /api/world`.
- `client/src/App.js` : Application React utilisant `componentDidMount()` avec `async/await` pour récupérer le message initial et un formulaire envoyant les données via `POST`.

## Installation et exécution

### 1. Démarrer le serveur Express (port 5000)
```bash
cd server
npm install
npm start
```

### 2. Démarrer l'application React (port 3000)
Dans un second terminal :
```bash
cd client
npm install
npm start
```
