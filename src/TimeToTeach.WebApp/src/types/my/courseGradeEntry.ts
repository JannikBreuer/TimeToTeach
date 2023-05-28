import { Grade } from "./grade";

export type CourseGradeEntry = {
    id: string;
    displayName: string;
    grades: Grade[];
}