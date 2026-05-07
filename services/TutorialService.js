// Why Use a Service Layer?

// Instead of writing database code inside routes:

// keeps code clean
// reusable
// easier to maintain

class TutorialService {

    constructor(db) {
        this.client = db.sequelize;
        this.tutorial = db.tutorial;
    }

    async getAll(condition, order, pagination) {
        return this.tutorial.findAll({
            limit: pagination.limit,
            offset: pagination.offset,
            where: condition,
            order: order
        }).catch(function (err) {
            console.log(err);
        });
    }
}

module.exports = TutorialService;

// That means:

// condition → filters results (like WHERE title = 'JS')
// limit → max number of rows returned (pagination)
// offset → number of rows to skip (pagination)

// So it's basically:

// “Give me tutorials that match some filter, with pagination.”