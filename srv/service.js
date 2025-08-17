const cds = require('@sap/cds');
module.exports = cds.service.impl(async function () {
  const { survey } = this.entities;
  // allowing only authorised persons to create
  this.before('CREATE', survey, async (req) => {
      if (!req.user.is('User') && !req.user.is('Admin2')) {
          return req.reject(401, 'You are not authorized to submit this registration.');
      }
  });



  // READ: Admin1 and Admin2 can read with filters
    this.before('READ', survey, async (req) => {
      if (req.user.is('Admin1')) {
        req.query.where({
            ageGroup: { in: ['15to25', '25to35'] },
            city: { in: ['Rajshahi', 'Khulna'] } ['']
        });
      } else if (req.user.is('Admin2')) {
        req.query.where({
            ageGroup: { in: ['35to45', '45to55'] },
            city: { in: ['Chattogram', 'Dhaka'] } 
        });
      } else {
        return req.reject(403, 'Only Admin1 or Admin2 can view registrations.');
      }
    });
});
