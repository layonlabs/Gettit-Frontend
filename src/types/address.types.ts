export interface AddressParts {
  addressLine2: string;
  area: string;
  pincode: string;
  city: string;
  state: string;
}

export interface PincodeDetails {
  city: string | null;
  state: string | null;
  areas: string[];
}
