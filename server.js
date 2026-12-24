const app = require('./app');
const appConfig = require('./src/config/app.config');

app.listen(appConfig.port, () => {
  console.log(`Server BangunSupply berjalan di http://localhost:${appConfig.port}`);
  console.log(`Cek health endpoint: http://localhost:${appConfig.port}/api/health`);
});