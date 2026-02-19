export interface Brand {
  _id: string;
  name: string;
  image: string;
}

export interface BrandsResponse {
  data: Brand[];
}
