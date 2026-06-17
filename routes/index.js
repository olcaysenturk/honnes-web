/*
  Place routes with:
    -> a pattern
    -> and a referral to the name of the file under Next.js' pages folder
    -> might be separated into different files later
*/

module.exports = function getRoutes({ server, app }) {
    server.get('/', (req, res) => {
      return app.render(req, res, '/index');
    });
    server.get('/contact', (req, res) => {
      return app.render(req, res, '/contact');
    });
    server.get('/brands', (req, res) => {
      return app.render(req, res, '/brands');
    });
    server.get('/marka-detay', (req, res) => {
      return app.render(req, res, '/marka-detay');
    });
    server.get('/about-us', (req, res) => {
      return app.render(req, res, '/about-us');
    });
    server.get('/management-team', (req, res) => {
      return app.render(req, res, '/management-team');
    });
    server.get('/certificates', (req, res) => {
      return app.render(req, res, '/certificates');
    });
    server.get('/news-and-videos', (req, res) => {
      return app.render(req, res, '/news-and-videos');
    });
    server.get('/news-detail', (req, res) => {
      return app.render(req, res, '/news-detail');
    });
    server.get('/career', (req, res) => {
      return app.render(req, res, '/career');
    });
    server.get('/urunler', (req, res) => {
      return app.render(req, res, '/urunler');
    });
    server.get('/dunyada-honnes', (req, res) => {
      return app.render(req, res, '/dunyada-honnes');
    });
    server.get('/urun-detay', (req, res) => {
      let url = req.url;
      let errorCode = "";
      return app.render(req, res, '/urun-detay', url);
    });
    
  
    server.get("/*", (req, res) => {
      res.status(404);
      app.render(req, res, `/error-page`, {  errorCode: "404" });
    });
  };
  