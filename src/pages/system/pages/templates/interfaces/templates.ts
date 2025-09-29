export interface GeneralInfoFormDataType {
  name: string;
  import_config?: string;
  description: string;
  private: boolean;
}

export interface RolesFormDataType {
  roles: string[];
}

export interface Step {
  id: string;
  title: string;
}
