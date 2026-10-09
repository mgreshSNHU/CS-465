const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// Lists all the trips
const tripsList = async (req, res) => {
  Trip
    .find({})
    .exec()
    .then((trips) => {
      if (!trips) {
        return res
          .status(404)
          .json({ "message": "trips not found" });
      } else {
        return res
          .status(200)
          .json(trips);
      }
    })
    .catch((err) => {
      return res
        .status(404)
        .json(err);
    });
};

// Returns a single trip
const tripsFindByCode = async (req, res) => {
  Trip
    .find({ 'code': req.params.tripCode })
    .exec()
    .then((trip) => {
      if (!trip || trip.length === 0) {
        return res
          .status(404)
          .json({ "message": "trip not found" });
      } else {
        return res
          .status(200)
          .json(trip);
      }
    })
    .catch((err) => {
      return res
        .status(404)
        .json(err);
    });
};

// Creates a new trip
const tripsAddTrip = async (req, res) => {
  try {
    const {
      code,
      name,
      length,
      start,
      resort,
      perPerson,
      image,
      description
    } = req.body;

    // Check if trip code is already in use.
    const existingTrip = await Trip.findOne({ code });

    if (existingTrip) {
      return res.status(409).json({
        message: 'A trip with this code already exists'
      });
    }

    const newTrip = await Trip.create({
      code,
      name,
      length,
      start,
      resort,
      perPerson,
      image,
      description
    });

    return res.status(201).json(newTrip);

  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid trip data',
        error: err.message
      });
    }

    console.error('Error creating trip:', err);

    return res.status(500).json({
      message: 'Unable to create trip'
    });
  }
};

// Updates an existing trip
const tripsUpdateTrip = async (req, res) => {
  try {
    const tripCode = req.params.tripCode;

    const {
      name,
      length,
      start,
      resort,
      perPerson,
      image,
      description
    } = req.body;

    const updatedTrip = await Trip.findOneAndUpdate(
      { code: tripCode },
      {
        name,
        length,
        start,
        resort,
        perPerson,
        image,
        description
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedTrip) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    return res.status(200).json(updatedTrip);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid trip data',
        error: err.message
      });
    }

    console.error('Error updating trip:', err);

    return res.status(500).json({
      message: 'Unable to update trip'
    });
  }
};

// Delete an existing trip
const tripsDeleteTrip = async (req, res) => {
  try {
    const tripCode = req.params.tripCode;

    const deletedTrip = await Trip.findOneAndDelete({
      code: tripCode
    });

    if (!deletedTrip) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    return res.status(200).json({
      message: 'Trip deleted successfully',
      code: deletedTrip.code
    });
  } catch (err) {
    console.error('Error deleting trip:', err);

    return res.status(500).json({
      message: 'Unable to delete trip'
    });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};