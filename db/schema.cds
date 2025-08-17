namespace ngo.survey;

entity SkillRegistration {
  key ID                               : UUID;
  @mandatory fullName                  : String(100);       // Mandatory
  contactNo                            : String(20);        // Mandatory
  @mandatory ageGroup                  : String(30);        // Mandatory
  @mandatory city                      : String(30);        // Mandatory
  gender                               : String(10);        // Mandatory
  address                              : String(255);
  educationLevel                       : String(20);
  employmentStatus                     : String(20);
  languagesKnown                       : String(255);       // Comma-separated list
  skillsToLearn                        : String(255);       // Comma-separated list
  preferredLearningMode                : String(10);
  availableTime                        : Time;
  preferredWorkShift                   : String(10);
}

