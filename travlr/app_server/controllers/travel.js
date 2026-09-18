const tripsEndpoint = require('../../data/trips.json');

/* GET travel view */
const travel = (req, res) => {
  res.render('travel', {
    title: 'Travlr Getaways',
    trips: tripsEndpoint
  });
};

module.exports = {
  travel
};