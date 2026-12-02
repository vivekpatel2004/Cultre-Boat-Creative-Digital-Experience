export type WorkCategory =
  | "all"
  | "branding"
  | "campaigns"
  | "editorial"
  | "product"
  | "social"
  | "spaces";

export interface WorkProject {
  title: string;
  category: Exclude<WorkCategory, "all">;
  image: string;
}
