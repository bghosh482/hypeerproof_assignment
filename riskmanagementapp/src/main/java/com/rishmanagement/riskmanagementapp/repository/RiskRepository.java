package com.rishmanagement.riskmanagementapp.repository;

import com.rishmanagement.riskmanagementapp.entity.Risk;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskCategory;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RiskRepository extends JpaRepository<Risk, Long> {


  List<Risk> findByRiskCategory(RiskCategory category);

  List<Risk> findByRiskStatus(RiskStatus status);

  @Query("""
    SELECT DISTINCT r
    FROM Risk r
    LEFT JOIN FETCH r.mitigations
    WHERE (:category IS NULL OR r.riskCategory = :category)
      AND (:status IS NULL OR r.riskStatus = :status)
""")
  List<Risk> findRisks(
    @Param("category") RiskCategory category,
    @Param("status") RiskStatus status
  );
}
