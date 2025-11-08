import { Customer } from '../entities/user.entity';

export abstract class CustomerRepository {
  abstract create(customer: Customer): Promise<Customer>;
  abstract findAll(): Promise<Customer[]>;
}
