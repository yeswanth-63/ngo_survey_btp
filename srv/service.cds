using {ngo.survey as my} from '../db/schema';
service SurveyService{
    entity survey as projection on my.SkillRegistration;
}