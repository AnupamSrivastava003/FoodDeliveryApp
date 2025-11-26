package com.anupam.FoodDeliveryApp.repositories;

import com.anupam.FoodDeliveryApp.entities.Profile;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProfileRepository extends JpaRepository<Profile, Long> {
}
