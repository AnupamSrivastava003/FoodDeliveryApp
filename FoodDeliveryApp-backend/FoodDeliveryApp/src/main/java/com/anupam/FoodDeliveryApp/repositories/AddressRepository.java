package com.anupam.FoodDeliveryApp.repositories;

import com.anupam.FoodDeliveryApp.entities.Address;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AddressRepository extends JpaRepository<Address, Long> {
}
