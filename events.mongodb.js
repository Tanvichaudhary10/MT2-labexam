// Select Database
use eventsDB

// Initial Setup
db.events.insertMany([
    {
        id: 1,
        name: "Web Dev Bootcamp",
        club: "Coding Club",
        category: "Technical",
        fee: 200,
        seatsLeft: 30
    },
    {
        id: 2,
        name: "Photography Walk",
        club: "Photo Club",
        category: "Cultural",
        fee: 100,
        seatsLeft: 0
    },
    {
        id: 3,
        name: "24-Hour Hackathon",
        club: "Coding Club",
        category: "Technical",
        fee: 300,
        seatsLeft: 12
    }
    
]);

// Q5: Insert New Technical Event
db.events.insertOne({
    id: 7,
    name: "AI Workshop",
    club: "Coding Club",
    category: "Technical",
    fee: 180,
    seatsLeft: 25
});

// Display all Technical events
db.events.find({
    category: "Technical"
});

// Q6: Fee Search
// Display events with fee between 100 and 250
db.events.find(
    {
        fee: {
            $gte: 100,
            $lte: 250
        }
    },
    {
        _id: 0,
        name: 1,
        fee: 1
    }
);

// Q7: Open Registrations
// Technical and Business events with available seats
// Sort by fee ascending
db.events.find({
    category: {
        $in: ["Technical", "Business"]
    },
    seatsLeft: {
        $gt: 0
    }
}).sort({
    fee: 1
});

// Q8: Fee Revision
// Increase Cultural event fees by 25
db.events.updateMany(
    {
        category: "Cultural"
    },
    {
        $inc: {
            fee: 25
        }
    }
);

// Add featured tag without duplicates
db.events.updateOne(
    {
        id: 1
    },
    {
        $addToSet: {
            tags: "featured"
        }
    }
);

// Q9: End-of-Day Registration Update
db.events.bulkWrite([
    // Insert event ID 8
    {
        insertOne: {
            document: {
                id: 8,
                name: "Music Night",
                club: "Music Club",
                category: "Cultural",
                fee: 100,
                seatsLeft: 20
            }
        }
    },

    // Reduce seats of event ID 4 by 5
    {
        updateOne: {
            filter: {
                id: 4
            },
            update: {
                $inc: {
                    seatsLeft: -5
                }
            }
        }
    },

    // Set fee of event ID 12 to 120
    // Create record if it does not exist
    {
        updateOne: {
            filter: {
                id: 12
            },
            update: {
                $set: {
                    fee: 120
                }
            },
            upsert: true
        }
    },

    // Delete all events with zero seats
    {
        deleteMany: {
            filter: {
                seatsLeft: 0
            }
        }
    }
]);