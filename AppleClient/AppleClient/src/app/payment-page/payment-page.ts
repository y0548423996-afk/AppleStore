import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CustomerClass } from '../Moduls/CustomerClass/customer-class';
import { ServiceCustomers } from '../service-customers';
import { Router } from '@angular/router';
// import { OrderComplete} from '../order-complete/order-complete';  


@Component({
  selector: 'app-payment-page',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './payment-page.html',
  styleUrl: './payment-page.css',
})
export class PaymentPage implements OnInit {
  personalForm!: FormGroup;
  loginForm!: FormGroup;
  submitted = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';




  //משתנה שבודק אם אני על מצב הרשמה או התחברות
  selectedOption: 'login' | 'register' | null = null;
  currentCustomer: CustomerClass | null = null;


  constructor(
    private fb: FormBuilder,
    private customerService: ServiceCustomers,
    private router: Router
  ) { }




  ngOnInit(): void {
    this.personalForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{9,10}$')]],
      email: ['', [Validators.required, Validators.email]],
      birthDate: ['', [Validators.required, this.ageValidator]]
    });




    this.loginForm = this.fb.group({
      email: [''],
      phone: ['']
    });
  }




  choose(option: 'login' | 'register' | null) {
    this.selectedOption = option;
    this.submitted = false;
    // this.errorMessage = '';
    // this.successMessage = '';
  }




  SaveCustomer() {
    if (this.personalForm.invalid) {
      return;
    }
    const birthDateString: string = this.personalForm.value.birthDate;
    const birthDate: Date | undefined = birthDateString ? new Date(birthDateString) : undefined;


    const customer = new CustomerClass(
      this.personalForm.value.fullName,
      this.personalForm.value.phone,
      this.personalForm.value.email,
      birthDate
    );


    // console.log('🚀 שולח לקוח:', customer);
    this.isLoading = true;


    this.customerService.AddCustomer(customer).subscribe({
      next: (response) => {
        this.successMessage = 'הלקוח נשמר בהצלחה!';
        this.isLoading = false;
        this.personalForm.reset();
        this.submitted = false;
      },
      error: (error) => {
        console.error('❌ שגיאה בשמירה:', error);


        if (error.status === 0) {
          this.errorMessage = 'לא ניתן להתקשר לשרת. בדוק את החיבור.';
        } else if (error.status === 400) {
          this.errorMessage = 'נתונים לא תקינים. בדוק את הפרטים.';
        } else if (error.status === 500) {
          this.errorMessage = 'שגיאת שרת. נסה שוב מאוחר יותר.';
        } else {
          this.errorMessage = `שגיאה: ${error.message}`;
        }
        this.isLoading = false;
      },
      complete: () => {
        ///כשאר הבקשה הושלמה והטופס מלא
            this.router.navigate(['/OrderComplete']);

      }
    });

  }


  ageValidator(control: any) {
    if (!control.value) return null;


    const birthDate = new Date(control.value);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();




    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age >= 18 ? null : { underage: true };
  }
  get f() {
    return this.personalForm.controls;
  }
  get l() {
    return this.loginForm.controls;
  }


  onSubmit(): void {
    this.submitted = true;
    if (this.personalForm.invalid) {
      return;
    }
    alert('הטופס נשלח בהצלחה!');
    // איפוס הטופס
    this.personalForm.reset();
    this.submitted = false;
  }


  CheckCustomer() {
    const customer = new CustomerClass(
      undefined,
      this.loginForm.value.phone,
      this.loginForm.value.email,
      undefined)




    this.customerService.CheckIfExist(customer).subscribe({
      next: (existingCustomer) => {
        this.isLoading = false;


        if (existingCustomer != null) {
          // הלקוח קיים - שמור אותו
          this.currentCustomer = existingCustomer;
          localStorage.setItem('currentCustomer', JSON.stringify(existingCustomer));
          this.successMessage = 'התחברת בהצלחה!';
          console.log('✅ הלקוח קיים:', this.currentCustomer);
          this.router.navigate(['/OrderComplete']);


        } else {
          // הלקוח לא קיים
          this.errorMessage = 'הלקוח לא קיים במערכת. נא להירשם.';
          console.log('❌ הלקוח לא קיים');
          this.choose('register');

        }


        this.submitted = false;
      }, error: (error) => {
        console.error('❌ שגיאה בשמירה:', error);


        if (error.status === 0) {
          this.errorMessage = 'לא ניתן להתקשר לשרת. בדוק את החיבור.';
        } else if (error.status === 400) {
          this.errorMessage = 'נתונים לא תקינים. בדוק את הפרטים.';
        } else if (error.status === 500) {
          this.errorMessage = 'שגיאת שרת. נסה שוב מאוחר יותר.';
        } else {
          this.errorMessage = `שגיאה: ${error.message}`;
        }
        this.isLoading = false;
      },
      complete: () => {
        console.log('🏁 הבקשה הושלמה');

      }
    });
  }


}





