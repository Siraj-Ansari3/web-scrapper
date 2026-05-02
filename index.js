const axios = require('axios');
const cheerio = require('cheerio');
const express = require('express');
const PORT = 8000;  

const app = express();


const url = 'https://www.theguardian.com/international';
axios(url)
  .then(response => {
    const html = response.data;
    const $ = cheerio.load(html);
    const articles = [];
    $('.dcr-1tcu2e2', html).each(function() {
      const title = $(this).text();
      const url = $(this).find('a').attr('href');
      articles.push({ title, url });
    });
    console.log(articles);

  }).catch(console.error)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
