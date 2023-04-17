export type CreateOrUpdateStudent = {
  firstName: string;
  lastName: string;
  relatedClassNames: string[];
  id: string | null;
};
