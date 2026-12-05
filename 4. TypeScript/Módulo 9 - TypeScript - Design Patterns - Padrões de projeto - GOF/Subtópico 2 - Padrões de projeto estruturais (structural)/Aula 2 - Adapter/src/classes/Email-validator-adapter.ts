import isEmail from "validator/lib/isEmail";
import { EmailValidatorInterface } from "../interfaces/EmailValidator";

export class EmailValidatorAdapter implements EmailValidatorInterface {
  isEmail(value: string): boolean {
    return isEmail(value);
  }
}
