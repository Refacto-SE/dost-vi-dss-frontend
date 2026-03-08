declare module "*.css" {
  const classes: { [key: string]: string };
  export default classes;
}

declare module "*.png" {
  const value: string | { src: string };
  export default value;
}

declare module "*.jpg" {
  const value: string | { src: string };
  export default value;
}

declare module "*.svg" {
  const value: string | { src: string };
  export default value;
}
