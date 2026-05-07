// What This Route Does

// When user visits:

// http://localhost:3000/tutorials

// it:

// fetches tutorials from database
// sends them to EJS template
// renders HTML page

const express = require('express');
const router = express.Router();
const { Op } = require("sequelize");

var TutorialService = require("../services/TutorialService");
var db = require("../models");
var tutorialService = new TutorialService(db);

//
const getPagination = (page, size) => {
  const limit = size ? parseInt(size) : 5;
  const offset = page ? (parseInt(page) - 1) * limit : 0;
  return { limit, offset };
};

// ROUTE
router.get('/', async function (req, res) {

  // 1. Get values from URL
  const sort = req.query.sort;
  const title = req.query.title;
  const description = req.query.description;
  const published = req.query.published;
  const page = req.query.page;
  const size = req.query.size;

  // 2. ---------------- SORTING ----------------

  let order = [];

  if (sort) {
    const sortParts = sort.split(',');

    for (let i = 0; i < sortParts.length; i++) {
      const pair = sortParts[i].split(':');

      const field = pair[0];
      const direction = pair[1] || 'ASC';

      order.push([field, direction]);
    }
  }

  // 3. ---------------- FILTERING ----------------

  let filters = [];

  if (title) {
    filters.push({
      title: {
        [Op.like]: `%${title}%`
      }
    });
  }

  if (description) {
    filters.push({
      description: {
        [Op.like]: `%${description}%`
      }
    });
  }

  if (published !== undefined) {
    filters.push({
      published: published === "1"
    });
  }

  // combine filters safely
  let condition = {};

  if (filters.length > 0) {
    condition[Op.and] = filters;
  }

  // 4. ---------------- PAGINATION ----------------

  let limit = 5;   // default value
  let offset = 0;

  if (size) {
    limit = parseInt(size);
  }

  if (page) {
    offset = (parseInt(page) - 1) * limit;
  }

  let pagination = {
    limit: limit,
    offset: offset
  };

  // 5. ---------------- DATABASE CALL ----------------

  const tutorials = await tutorialService.getAll(
    condition,
    order,
    pagination
  );

  // 6. ---------------- RENDER PAGE ----------------

  res.render('tutorials', {
    tutorials: tutorials
  });

});
// router.get('/', async function(req, res) {

//   const { sort, title, description, published, page, size } = req.query;

//   const order = sort
//     ? sort.split(',').map(pair => {
//         const [field, direction] = pair.split(':');
//         return [field, direction || 'ASC'];
//       })
//     : [];

//   const titleCondition = title
//     ? { title: { [Op.like]: `%${title}%` } }
//     : null;

//   const descCondition = description
//     ? { description: { [Op.like]: `%${description}%` } }
//     : null;

//   const publishedCondition = published
//     ? { published: published === "1" }
//     : null;

//   const condition = {
//     [Op.and]: [
//       titleCondition,
//       descCondition,
//       publishedCondition
//     ].filter(Boolean)
//   };

//   const pagination = getPagination(page, size);

//   const tutorials = await tutorialService.getAll(
//     condition,
//     order,
//     pagination
//   );

//   res.render('tutorials', { tutorials });
// });

module.exports = router;