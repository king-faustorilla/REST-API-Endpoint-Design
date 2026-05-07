// What This Model Does

// Creates a table:

// tutorials

// with columns:

// Column	    Type
// title	    STRING
// description	STRING
// published	BOOLEAN

module.exports = (sequelize, Sequelize) => {

  const Tutorial = sequelize.define("tutorial", {

    title: {
      type: Sequelize.STRING
    },

    description: {
      type: Sequelize.STRING
    },

    published: {
      type: Sequelize.BOOLEAN
    }

  }, {
    timestamps: false
  });

  return Tutorial;
};