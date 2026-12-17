export interface WebringMember {
  name: string;
  url: string;
  note?: string;
}

// Add friendly personal sites to connect the webring.
export const webringMembers: WebringMember[] = [];
