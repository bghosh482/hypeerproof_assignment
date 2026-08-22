package com.rishmanagement.riskmanagementapp.repository;

import com.rishmanagement.riskmanagementapp.entity.Mitigation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MitigationRepository extends JpaRepository<Mitigation, Long> {
}
