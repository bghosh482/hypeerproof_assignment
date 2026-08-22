package com.rishmanagement.riskmanagementapp.entity.dtos;

import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskCategory;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.RiskStatus;
import com.rishmanagement.riskmanagementapp.entity.entityEnum.Severity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RiskResponse {

  private Long id;
  private String title;
  private String description;
  private RiskCategory riskCategory;
  private String owner;
  private Integer likelihood;
  private Integer impact;
  private RiskStatus riskStatus;

  private Integer inherentScore;
  private Severity inherentSeverity;

  private Integer residualScore;
  private Severity residualSeverity;

  private Integer mitigationCount;

  private List<MitigationResponse> mitigations;

  private LocalDateTime createdAt;
  private LocalDateTime updatedAt;


}