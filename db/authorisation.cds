using {ngo.survey as my} from '../db/schema';
 
annotate my.SkillRegistration with @restrict: [
    { grant: 'CREATE', to: 'User' },
    { grant: ['READ', 'UPDATE'], to: 'Admin1' },
    { grant: '*', to: 'Admin2' }
];