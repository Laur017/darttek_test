export type ContactType = 'personal' | 'corporate' | 'third-party';


export interface BusinessCard {
id: string;
fullName: string;
position?: string;
companyName?: string;
telephone?: string;
email?: string;
contactType: ContactType;
}