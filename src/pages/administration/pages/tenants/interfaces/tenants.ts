export interface GeneralInfoFormDataType {
  id?: string;
  name?: string;
  display_name: string;
  description: string;
}

export interface RolesFormDataType {
  roles: string[];
}

export interface Step {
  id: string;
  title: string;
}
