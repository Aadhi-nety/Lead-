const mongoose = require('mongoose');
const Lead = require('./models/Lead'); // Correct import of Lead model
const { faker } = require('@faker-js/faker');
require('dotenv').config();

async function seedLeads() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    await Lead.deleteMany({});  // Clear existing leads
    console.log("Old leads deleted");

    const leads = [];
    for (let i = 0; i < 100; i++) {
      leads.push({
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        email: faker.internet.email(),
        phone: faker.phone.number(),
        company: faker.company.name(),
        city: faker.location.city(),
        state: faker.location.state(),
        source: faker.helpers.arrayElement(['website','facebook_ads','google_ads','referral','events','other']),
        status: faker.helpers.arrayElement(['new','contacted','qualified','lost','won']),
        score: faker.number.int({ min: 0, max: 100 }),
        lead_value: faker.number.int({ min: 100, max: 10000 }),
        last_activity_at: faker.date.recent(),
        is_qualified: faker.datatype.boolean()
      });
    }

    await Lead.insertMany(leads);
    console.log("Seeded 100 leads");
    process.exit();

  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedLeads();
