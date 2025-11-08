import { Injectable } from '@nestjs/common';
import { CustomerRepository } from '../../domain/repositories/customer.repository';
import { Customer } from '../../domain/entities/user.entity';
import { NetworkResources } from 'inspector/promises';

@Injectable()
export class CreateCustomerUseCase {
  constructor(private readonly customerRepository: CustomerRepository) {}

  async execute(newCustomer: {
    name: string;
    lastname: string;
    age: string;
    email: string;
  }): Promise<Customer> {
    const Customernew = new Customer(
      newCustomer.name,
      newCustomer.lastname,
      newCustomer.age,
      newCustomer.email,
      new Date(),
    );

    return this.customerRepository.create(Customernew);
  }
}
