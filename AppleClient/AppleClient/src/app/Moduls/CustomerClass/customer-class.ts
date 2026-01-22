export class CustomerClass {
  Name?: string;
  Phone?: string;
  Email?: string;
  BirthDate?: string; // שים לב: string במקום Date!
 
  constructor(
    name?: string,
    phone?: string,
    email?: string,
    birthDate?: Date
  ) {
    this.Name = name;
    this.Phone = phone;
    this.Email = email;
    // המרה לפורמט ISO string שה-C# מבין
    this.BirthDate = birthDate ? birthDate.toISOString().split('T')[0] : undefined;
  }
}



