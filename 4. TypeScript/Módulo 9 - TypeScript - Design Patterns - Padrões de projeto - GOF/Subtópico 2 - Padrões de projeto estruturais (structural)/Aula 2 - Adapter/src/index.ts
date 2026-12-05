import { EmailValidatorAdapter } from "./classes/Email-validator-adapter";
import { EmailValidatorInterface } from "./interfaces/EmailValidator";

function validaEmail(emailValidator: EmailValidatorInterface, email: string): void {
  if(emailValidator.isEmail(email)){
    console.log('Email válido');
  } else {
    console.log('Email inválido');
  }
}

validaEmail(new EmailValidatorAdapter(), 'luizotavioassilva@gmail.com');
